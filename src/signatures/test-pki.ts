/**
 * A throwaway certificate authority for tests, with the services its
 * certificates point to: issuer certificates, OCSP, CRLs and timestamps.
 * Nothing here touches the network.
 */

import { toArrayBuffer } from "#src/helpers/buffer.ts";
import * as asn1js from "asn1js";
import * as pkijs from "pkijs";

import { CryptoKeySigner } from "./signers/crypto-key";

const KEY = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" } as const;
const HOST = "http://pki.example";
const DAY = 86_400_000;

export interface Entity {
  name: string;
  cert: pkijs.Certificate;
  der: Uint8Array;
  keys: CryptoKeyPair;
}

const ber = (value: { toBER(sizeOnly?: boolean): ArrayBuffer }) =>
  new Uint8Array(value.toBER(false));

let serial = 1;

function uri(value: string) {
  return new pkijs.GeneralName({ type: 6, value });
}

function extension(extnID: string, value: { toBER(sizeOnly?: boolean): ArrayBuffer }) {
  return new pkijs.Extension({ extnID, critical: false, extnValue: value.toBER(false) });
}

/** Create a certificate that says where its issuer, OCSP answer and CRL are. */
export async function createEntity(name: string, issuer?: Entity): Promise<Entity> {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const keys = (await crypto.subtle.generateKey(
    { ...KEY, modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  const cert = new pkijs.Certificate({
    version: 2,
    serialNumber: new asn1js.Integer({ value: serial++ }),
  });

  cert.subject.typesAndValues.push(
    new pkijs.AttributeTypeAndValue({
      type: "2.5.4.3",
      value: new asn1js.Utf8String({ value: name }),
    }),
  );
  cert.issuer = issuer?.cert.subject ?? cert.subject;
  cert.notBefore.value = new Date(Date.now() - DAY);
  cert.notAfter.value = new Date(Date.now() + 30 * DAY);
  await cert.subjectPublicKeyInfo.importKey(keys.publicKey);

  if (issuer) {
    const access = (accessMethod: string, path: string) =>
      new pkijs.AccessDescription({ accessMethod, accessLocation: uri(`${HOST}/${path}`) });

    cert.extensions = [
      extension(
        "1.3.6.1.5.5.7.1.1",
        new pkijs.InfoAccess({
          accessDescriptions: [
            access("1.3.6.1.5.5.7.48.1", `ocsp/${name}`),
            access("1.3.6.1.5.5.7.48.2", `${issuer.name}.cer`),
          ],
        }).toSchema(),
      ),
      extension(
        "2.5.29.31",
        new pkijs.CRLDistributionPoints({
          distributionPoints: [
            new pkijs.DistributionPoint({ distributionPoint: [uri(`${HOST}/${issuer.name}.crl`)] }),
          ],
        }).toSchema(),
      ),
    ];
  }

  await cert.sign((issuer?.keys ?? keys).privateKey, "SHA-256");

  return { name, cert, der: ber(cert.toSchema(true)), keys };
}

export async function createCrl(issuer: Entity): Promise<Uint8Array> {
  const crl = new pkijs.CertificateRevocationList({
    version: 1,
    issuer: issuer.cert.subject,
    thisUpdate: new pkijs.Time({ value: new Date(Date.now() - 1000) }),
    nextUpdate: new pkijs.Time({ value: new Date(Date.now() + DAY) }),
  });

  await crl.sign(issuer.keys.privateKey, "SHA-256");

  return ber(crl.toSchema(true));
}

/** Certificate status in an OCSP response: [0] good, [2] unknown (RFC 6960). */
export async function createOcsp(
  entity: Entity,
  issuer: Entity,
  status: "good" | "unknown" = "good",
): Promise<Uint8Array> {
  const certID = new pkijs.CertID();
  await certID.createForCertificate(entity.cert, {
    hashAlgorithm: "SHA-1",
    issuerCertificate: issuer.cert,
  });

  const basic = new pkijs.BasicOCSPResponse();
  basic.tbsResponseData.responderID = issuer.cert.subject;
  basic.tbsResponseData.producedAt = new Date();
  basic.tbsResponseData.responses.push(
    new pkijs.SingleResponse({
      certID,
      certStatus: new asn1js.Primitive({
        idBlock: { tagClass: 3, tagNumber: status === "good" ? 0 : 2 },
      }),
      thisUpdate: new Date(),
    }),
  );
  basic.certs = [issuer.cert];
  await basic.sign(issuer.keys.privateKey, "SHA-256");

  return ber(
    new pkijs.OCSPResponse({
      responseStatus: new asn1js.Enumerated({ value: 0 }),
      responseBytes: new pkijs.ResponseBytes({
        responseType: "1.3.6.1.5.5.7.48.1.1",
        response: new asn1js.OctetString({
          valueHex: basic.toSchema().toBER(false),
        }),
      }),
    }).toSchema(),
  );
}

/** Wrap certificates as a .p7c file, the other form issuers are served in. */
export function createCertificateBundle(entities: Entity[]): Uint8Array {
  const signedData = new pkijs.SignedData({
    version: 1,
    encapContentInfo: new pkijs.EncapsulatedContentInfo({ eContentType: "1.2.840.113549.1.7.1" }),
    certificates: entities.map(({ cert }) => cert),
  });

  return ber(
    new pkijs.ContentInfo({
      contentType: "1.2.840.113549.1.7.2",
      content: signedData.toSchema(true),
    }).toSchema(),
  );
}

/** An RFC 3161 token. `certificates` go into it in the order given. */
export async function createTimestampToken(
  digest: Uint8Array,
  tsa: Entity,
  certificates: Entity[] = [tsa],
): Promise<Uint8Array> {
  const info = new pkijs.TSTInfo({
    version: 1,
    policy: "1.2.3.4",
    messageImprint: new pkijs.MessageImprint({
      hashAlgorithm: new pkijs.AlgorithmIdentifier({ algorithmId: "2.16.840.1.101.3.4.2.1" }),
      hashedMessage: new asn1js.OctetString({ valueHex: toArrayBuffer(digest) }),
    }),
    serialNumber: new asn1js.Integer({ value: serial++ }),
    genTime: new Date(),
  });
  const signedData = new pkijs.SignedData({
    version: 3,
    encapContentInfo: new pkijs.EncapsulatedContentInfo({
      eContentType: "1.2.840.113549.1.9.16.1.4",
      eContent: new asn1js.OctetString({ valueHex: info.toSchema().toBER(false) }),
    }),
    certificates: certificates.map(({ cert }) => cert),
    signerInfos: [
      new pkijs.SignerInfo({
        version: 1,
        sid: new pkijs.IssuerAndSerialNumber({
          issuer: tsa.cert.issuer,
          serialNumber: tsa.cert.serialNumber,
        }),
      }),
    ],
  });

  await signedData.sign(tsa.keys.privateKey, 0, "SHA-256");

  return ber(
    new pkijs.ContentInfo({
      contentType: "1.2.840.113549.1.7.2",
      content: signedData.toSchema(true),
    }).toSchema(),
  );
}

/**
 * A signer and a timestamp authority under their own roots, and the web
 * servers behind them. Change `answers` to break one of them.
 */
export async function createTestPki() {
  const root = await createEntity("Root");
  const ca = await createEntity("CA", root);
  const signer = await createEntity("Signer", ca);
  const tsaRoot = await createEntity("TsaRoot");
  const tsaCa = await createEntity("TsaCA", tsaRoot);
  const tsa = await createEntity("TSA", tsaCa);

  const answers = new Map<string, Uint8Array>([
    [`${HOST}/Root.cer`, root.der],
    [`${HOST}/CA.cer`, ca.der],
    [`${HOST}/TsaRoot.cer`, tsaRoot.der],
    [`${HOST}/TsaCA.cer`, tsaCa.der],
    [`${HOST}/ocsp/CA`, await createOcsp(ca, root)],
    [`${HOST}/ocsp/Signer`, await createOcsp(signer, ca)],
    [`${HOST}/ocsp/TsaCA`, await createOcsp(tsaCa, tsaRoot)],
    [`${HOST}/ocsp/TSA`, await createOcsp(tsa, tsaCa)],
    [`${HOST}/Root.crl`, await createCrl(root)],
    [`${HOST}/CA.crl`, await createCrl(ca)],
    [`${HOST}/TsaRoot.crl`, await createCrl(tsaRoot)],
    [`${HOST}/TsaCA.crl`, await createCrl(tsaCa)],
  ]);
  const requested: string[] = [];

  return {
    root,
    ca,
    signer,
    tsaRoot,
    tsaCa,
    tsa,
    answers,
    requested,
    /** Answers from `answers`, and 404 for anything else. */
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    fetch: (async (url: string) => {
      const path = url.replace(`${HOST}/`, "");
      const answer = answers.get(url);

      requested.push(path);

      return answer ? new Response(answer) : new Response(null, { status: 404 });
    }) as unknown as typeof globalThis.fetch,
    timestampAuthority: {
      // The signing certificate comes last, as some authorities send it.
      timestamp: (digest: Uint8Array) => createTimestampToken(digest, tsa, [tsaCa, tsa]),
    },
    pdfSigner: new CryptoKeySigner(signer.keys.privateKey, signer.der, "RSA", KEY.name),
  };
}
