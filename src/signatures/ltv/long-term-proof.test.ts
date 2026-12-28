/**
 * Long-term proof (PAdES B-LTA) end to end, against a certificate authority
 * that only exists in these tests.
 */

import { PDF } from "#src/api/pdf.ts";
import { PdfRef } from "#src/objects/pdf-ref.ts";
import { PdfStream } from "#src/objects/pdf-stream.ts";
import { computeSha1Hex } from "#src/signatures/ltv/vri.ts";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { buildCertificateChain, isRootCertificate } from "../aia";
import { DefaultRevocationProvider } from "../revocation";
import {
  createCertificateBundle,
  createCrl,
  createOcsp,
  createTestPki,
  createTimestampToken,
} from "../test-pki";
import { LtvDataGatherer } from "./gatherer";

const HOST = "http://pki.example";
const digest = new Uint8Array(32).fill(7);

let pki: Awaited<ReturnType<typeof createTestPki>>;
let answers: [string, Uint8Array][];

beforeAll(async () => {
  pki = await createTestPki();
  answers = [...pki.answers];
});

beforeEach(() => {
  pki.answers.clear();
  for (const [url, answer] of answers) {
    pki.answers.set(url, answer);
  }
  pki.requested.length = 0;
  vi.spyOn(console, "warn").mockImplementation(() => {});
  // Every request must go through the fetch that was passed in.
  vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Not through the given fetch"));
});

afterEach(() => {
  expect(globalThis.fetch).not.toHaveBeenCalled();
  vi.restoreAllMocks();
});

const hashes = async (items: Uint8Array[]) => (await Promise.all(items.map(computeSha1Hex))).sort();

const gather = (cms: Uint8Array, options: { includeCrls?: boolean } = {}) =>
  new LtvDataGatherer({
    fetch: pki.fetch,
    revocationProvider: new DefaultRevocationProvider({ fetch: pki.fetch }),
    ...options,
  }).gather(cms);

async function signedPdf() {
  const pdf = PDF.create();
  pdf.addPage();
  await pdf.sign({
    signer: pki.pdfSigner,
    level: "B-T",
    timestampAuthority: pki.timestampAuthority,
  });

  return pdf;
}

/** The proof stored in the document, by kind. */
async function storedProof(bytes: Uint8Array) {
  const pdf = await PDF.load(bytes);
  const resolve = pdf.context.registry.resolve.bind(pdf.context.registry);
  const dss = pdf.getCatalog().getDict("DSS", resolve);
  const read = (key: string) =>
    [...(dss?.getArray(key, resolve) ?? [])].map(item => {
      const stream = item instanceof PdfRef ? resolve(item) : item;

      if (!(stream instanceof PdfStream)) {
        throw new Error(`${key} holds something that is not a stream`);
      }

      return stream.getDecodedData();
    });

  return { certificates: read("Certs"), ocsp: read("OCSPs"), crls: read("CRLs") };
}

const lastRevision = (bytes: Uint8Array) => {
  const text = Buffer.from(bytes).toString("latin1");
  const previousEnd = text.lastIndexOf("%%EOF", text.lastIndexOf("%%EOF") - 1);

  return text.slice(previousEnd);
};

describe("certificate path", () => {
  it("orders the certificates it already has and leaves out the others", async () => {
    const chain = await buildCertificateChain(pki.signer.der, {
      existingChain: [pki.tsa.der, pki.root.der, pki.ca.der],
      fetch: pki.fetch,
    });

    expect(chain).toEqual([pki.ca.der, pki.root.der]);
    expect(pki.requested).toEqual([]);
  });

  it("downloads what is missing, also from a PKCS#7 bundle", async () => {
    pki.answers.set(`${HOST}/Root.cer`, createCertificateBundle([pki.tsaRoot, pki.root]));

    const chain = await buildCertificateChain(pki.signer.der, { fetch: pki.fetch });

    expect(chain).toEqual([pki.ca.der, pki.root.der]);
    expect(pki.requested).toEqual(["CA.cer", "Root.cer"]);
  });

  it("rejects a bundle without certificates", async () => {
    pki.answers.set(`${HOST}/CA.cer`, createCertificateBundle([]));

    await expect(buildCertificateChain(pki.signer.der, { fetch: pki.fetch })).rejects.toThrow(
      "Failed to parse issuer certificate",
    );
  });

  it("knows a root certificate", () => {
    expect(isRootCertificate(pki.root.der)).toBe(true);
    expect(isRootCertificate(pki.ca.der)).toBe(false);
  });
});

describe("revocation answers", () => {
  const provider = () => new DefaultRevocationProvider({ fetch: pki.fetch });

  it("accepts an OCSP answer about the certificate", async () => {
    expect(await provider().getOCSP(pki.signer.der, pki.ca.der)).toEqual(
      pki.answers.get(`${HOST}/ocsp/Signer`),
    );
  });

  it("refuses an OCSP answer about another certificate", async () => {
    pki.answers.set(`${HOST}/ocsp/Signer`, await createOcsp(pki.ca, pki.root));

    expect(await provider().getOCSP(pki.signer.der, pki.ca.der)).toBeNull();
  });

  it("refuses an OCSP answer that does not know the certificate", async () => {
    pki.answers.set(`${HOST}/ocsp/Signer`, await createOcsp(pki.signer, pki.ca, "unknown"));

    expect(await provider().getOCSP(pki.signer.der, pki.ca.der)).toBeNull();
  });

  it("accepts the issuer's CRL only", async () => {
    expect(await provider().getCRL(pki.signer.der)).toEqual(pki.answers.get(`${HOST}/CA.crl`));

    pki.answers.set(`${HOST}/CA.crl`, await createCrl(pki.tsaCa));
    expect(await provider().getCRL(pki.signer.der)).toBeNull();

    pki.answers.set(`${HOST}/CA.crl`, new TextEncoder().encode("<html>Sorry</html>"));
    expect(await provider().getCRL(pki.signer.der)).toBeNull();
  });
});

describe("gathering proof", () => {
  it("starts at the certificate that signed, wherever it is in the token", async () => {
    const token = await createTimestampToken(digest, pki.tsa, [pki.tsaCa, pki.tsa]);
    const data = await gather(token);

    expect(data.warnings).toEqual([]);
    expect(await hashes(data.certificates)).toEqual(
      await hashes([pki.tsa.der, pki.tsaCa.der, pki.tsaRoot.der]),
    );
    expect(await hashes(data.ocspResponses)).toEqual(
      await hashes([pki.answers.get(`${HOST}/ocsp/TSA`)!, pki.answers.get(`${HOST}/ocsp/TsaCA`)!]),
    );
    // There was an OCSP answer for each, so no CRL was needed.
    expect(data.crls).toEqual([]);
  });

  it("adds the CRLs as well when asked", async () => {
    const token = await createTimestampToken(digest, pki.tsa);
    const data = await gather(token, { includeCrls: true });

    expect(data.warnings).toEqual([]);
    expect(data.ocspResponses).toHaveLength(2);
    expect(await hashes(data.crls)).toEqual(
      await hashes([
        pki.answers.get(`${HOST}/TsaCA.crl`)!,
        pki.answers.get(`${HOST}/TsaRoot.crl`)!,
      ]),
    );
  });

  it("makes do with the CRL when OCSP is down", async () => {
    pki.answers.delete(`${HOST}/ocsp/TSA`);
    const data = await gather(await createTimestampToken(digest, pki.tsa));

    expect(data.warnings).toEqual([]);
    expect(data.crls).toEqual([pki.answers.get(`${HOST}/TsaCA.crl`)]);
  });

  it("says when nothing tells whether a certificate was revoked", async () => {
    pki.answers.delete(`${HOST}/ocsp/TSA`);
    pki.answers.delete(`${HOST}/TsaCA.crl`);
    const data = await gather(await createTimestampToken(digest, pki.tsa), { includeCrls: true });

    expect(data.warnings.map(({ code }) => code)).toEqual(["REVOCATION_UNAVAILABLE"]);
    expect(data.ocspResponses).toHaveLength(1);
  });

  it("says when the path does not reach a root", async () => {
    pki.answers.delete(`${HOST}/TsaRoot.cer`);
    const data = await gather(await createTimestampToken(digest, pki.tsa));

    expect(data.warnings.map(({ code }) => code)).toContain("CHAIN_INCOMPLETE");
  });

  it("asks once about a certificate that several signatures share", async () => {
    const gatherer = new LtvDataGatherer({
      fetch: pki.fetch,
      revocationProvider: new DefaultRevocationProvider({ fetch: pki.fetch }),
    });
    const token = await createTimestampToken(digest, pki.tsa);

    await Promise.all([gatherer.gather(token), gatherer.gather(token)]);

    expect(pki.requested.filter(path => path === "ocsp/TSA")).toHaveLength(1);
  });
});

describe("addArchivalData", () => {
  it("embeds all proof first, and seals the whole file with the timestamp", async () => {
    const pdf = await signedPdf();
    const { bytes, warnings, signatureCount } = await pdf.addArchivalData({
      timestampAuthority: pki.timestampAuthority,
      sampleTimestamp: await pki.timestampAuthority.timestamp(digest),
      fetch: pki.fetch,
      includeCrls: true,
    });

    expect(signatureCount).toBe(1);
    expect(warnings).toEqual([]);

    const proof = await storedProof(bytes);

    expect(await hashes(proof.certificates)).toEqual(
      await hashes(
        [pki.root, pki.ca, pki.signer, pki.tsaRoot, pki.tsaCa, pki.tsa].map(({ der }) => der),
      ),
    );
    expect(proof.ocsp).toHaveLength(4);
    expect(proof.crls).toHaveLength(4);

    // The timestamp is the last change, and covers everything but itself.
    const last = lastRevision(bytes);
    const range = last.match(/\/ByteRange\s*\[\s*0\s+(\d+)\s+(\d+)\s+(\d+)/);

    expect(last).toContain("/DocTimeStamp");
    expect(last).not.toContain("/Type /DSS");
    expect(Number(range?.[2]) + Number(range?.[3])).toBe(bytes.length);
  });

  it("uses the sample for an authority the document has not seen yet", async () => {
    const pdf = PDF.create();
    pdf.addPage();
    await pdf.sign({ signer: pki.pdfSigner, level: "B-B" });

    const { bytes } = await pdf.addArchivalData({
      timestampAuthority: pki.timestampAuthority,
      sampleTimestamp: await pki.timestampAuthority.timestamp(digest),
      fetch: pki.fetch,
    });

    expect(lastRevision(bytes)).toContain("/DocTimeStamp");
    expect(await hashes((await storedProof(bytes)).certificates)).toEqual(
      expect.arrayContaining(await hashes([pki.tsaRoot.der, pki.tsaCa.der, pki.tsa.der])),
    );
  });

  it("adds the timestamp's own proof afterwards without a sample", async () => {
    const pdf = await signedPdf();
    const { bytes, warnings } = await pdf.addArchivalData({
      timestampAuthority: pki.timestampAuthority,
      fetch: pki.fetch,
    });

    expect(warnings).toEqual([]);
    expect(lastRevision(bytes)).not.toContain("/DocTimeStamp");
  });

  it("adds what the sample did not show afterwards", async () => {
    const pdf = await signedPdf();
    const { root, ca, signer } = pki;
    const { bytes } = await pdf.addArchivalData({
      timestampAuthority: {
        timestamp: async data => createTimestampToken(data, signer, [signer, ca, root]),
      },
      sampleTimestamp: await createTimestampToken(digest, pki.tsa),
      fetch: pki.fetch,
    });

    // Signer, CA and root were in the document already: nothing to add.
    expect(lastRevision(bytes)).toContain("/DocTimeStamp");

    const other = await createTestPki();
    pki.answers.clear();
    for (const [url, answer] of other.answers) {
      pki.answers.set(url, answer);
    }

    const again = await (
      await PDF.load(bytes)
    ).addArchivalData({
      timestampAuthority: other.timestampAuthority,
      sampleTimestamp: await createTimestampToken(digest, pki.tsa),
      fetch: pki.fetch,
    });

    expect(lastRevision(again.bytes)).not.toContain("/DocTimeStamp");
    expect(await hashes((await storedProof(again.bytes)).certificates)).toEqual(
      expect.arrayContaining(await hashes([other.tsa.der])),
    );
  });

  it("reports missing proof and still seals", async () => {
    const pdf = await signedPdf();
    pki.answers.delete(`${HOST}/ocsp/Signer`);
    pki.answers.delete(`${HOST}/CA.crl`);

    const { bytes, warnings } = await pdf.addArchivalData({
      timestampAuthority: pki.timestampAuthority,
      sampleTimestamp: await pki.timestampAuthority.timestamp(digest),
      fetch: pki.fetch,
      includeCrls: true,
    });

    expect(warnings.map(({ code }) => code)).toEqual(["REVOCATION_UNAVAILABLE"]);
    expect(lastRevision(bytes)).toContain("/DocTimeStamp");
  });
});
