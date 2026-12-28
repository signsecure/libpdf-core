/**
 * Authority Information Access (AIA) certificate chain builder.
 *
 * Downloads missing intermediate certificates from URLs embedded in certificates
 * to complete the certificate chain for long-term validation.
 *
 * RFC 5280: Section 4.2.2.1 - Authority Information Access
 */

import { bytesToHex, toArrayBuffer } from "#src/helpers/buffer.ts";
import { pemToDer } from "#src/helpers/pem.ts";
import { fromBER } from "asn1js";
import * as pkijs from "pkijs";

import { OID_AD_CA_ISSUERS, OID_AUTHORITY_INFO_ACCESS } from "./oids";
import { CertificateChainError } from "./types";

/**
 * Options for AIA chain builder.
 */
export interface AiaChainBuilderOptions {
  /**
   * Maximum number of certificates to fetch.
   * Prevents infinite loops in case of circular references.
   * @default 10
   */
  maxChainLength?: number;

  /**
   * Request timeout in milliseconds.
   * @default 15000
   */
  timeout?: number;

  /**
   * Custom fetch implementation.
   */
  fetch?: typeof globalThis.fetch;
}

/**
 * Build a complete certificate chain using AIA extensions.
 *
 * Given a certificate, this function:
 * 1. Checks if the certificate has a CA Issuers URL in AIA
 * 2. Downloads the issuer certificate
 * 3. Repeats until a self-signed (root) certificate is found
 *
 * @example
 * ```typescript
 * const chain = await buildCertificateChain(signerCert, {
 *   existingChain: signer.certificateChain,
 * });
 * ```
 */
export async function buildCertificateChain(
  certificate: Uint8Array,
  options: AiaChainBuilderOptions & {
    /** Existing chain certificates (if any) */
    existingChain?: Uint8Array[];
  } = {},
): Promise<Uint8Array[]> {
  const maxChainLength = options.maxChainLength ?? 10;
  const timeout = options.timeout ?? 15000;
  const fetchFn = options.fetch ?? globalThis.fetch;

  const known: { der: Uint8Array; cert: pkijs.Certificate }[] = [];

  for (const der of options.existingChain ?? []) {
    try {
      known.push({ der, cert: parseCertificate(der) });
    } catch (error) {
      console.warn(`Could not parse existing certificate, will ignore it`);
      console.warn(error);
    }
  }

  // Only the certificates on the path are returned, each followed by its
  // issuer. The existing ones may come in any order, as CMS allows.
  const chain: Uint8Array[] = [];
  let currentCert = parseCertificate(certificate);
  const seenSerials = new Set([getSerialKey(currentCert)]);

  while (chain.length < maxChainLength && !isSelfSigned(currentCert)) {
    const child = currentCert;
    let issuer = known.find(
      ({ cert }) => !seenSerials.has(getSerialKey(cert)) && isNamedIssuer(cert, child),
    );

    if (!issuer) {
      const caIssuersUrl = getCaIssuersUrl(child);

      if (!caIssuersUrl) {
        // No AIA - chain is incomplete but we can't do anything more
        break;
      }

      let data: Uint8Array;

      try {
        data = await fetchCertificate(caIssuersUrl, fetchFn, timeout);
      } catch (error) {
        throw new CertificateChainError(
          `Failed to fetch issuer certificate from ${caIssuersUrl}: ${error instanceof Error ? error.message : String(error)}`,
        );
      }

      const downloaded = parseIssuers(data);

      issuer = downloaded.find(({ cert }) => isNamedIssuer(cert, child)) ?? downloaded[0];

      if (!issuer) {
        throw new CertificateChainError(`Failed to parse issuer certificate from ${caIssuersUrl}`);
      }
    }

    const issuerKey = getSerialKey(issuer.cert);

    if (seenSerials.has(issuerKey)) {
      // Already have this certificate - break to avoid infinite loop
      break;
    }

    chain.push(issuer.der);
    seenSerials.add(issuerKey);
    currentCert = issuer.cert;
  }

  return chain;
}

/** Parse a downloaded certificate, or the certificates in a PKCS#7 file (.p7c). */
function parseIssuers(data: Uint8Array): { der: Uint8Array; cert: pkijs.Certificate }[] {
  try {
    return [{ der: data, cert: parseCertificate(data) }];
  } catch {
    // Not a single certificate
  }

  try {
    const contentInfo = new pkijs.ContentInfo({ schema: fromBER(toArrayBuffer(data)).result });
    const signedData = new pkijs.SignedData({ schema: contentInfo.content });

    return (signedData.certificates ?? [])
      .filter(cert => cert instanceof pkijs.Certificate)
      .map(cert => ({ der: new Uint8Array(cert.toSchema().toBER(false)), cert }));
  } catch {
    return [];
  }
}

function isNamedIssuer(issuer: pkijs.Certificate, cert: pkijs.Certificate): boolean {
  return sameName(issuer.subject, cert.issuer);
}

/**
 * Parse a DER-encoded certificate.
 */
function parseCertificate(der: Uint8Array): pkijs.Certificate {
  const asn1 = fromBER(toArrayBuffer(normalizeCertificateEncoding(der)));

  if (asn1.offset === -1) {
    throw new Error("Failed to parse certificate");
  }

  return new pkijs.Certificate({ schema: asn1.result });
}

/** Normalize binary DER, PEM, or a bare Base64 certificate response to DER. */
function normalizeCertificateEncoding(data: Uint8Array): Uint8Array {
  if (data[0] === 0x30) {
    return data;
  }

  const text = new TextDecoder().decode(data).trim();
  const base64Body = text
    .replace(/-----BEGIN CERTIFICATE-----/g, "")
    .replace(/-----END CERTIFICATE-----/g, "")
    .replace(/\s/g, "");

  if (
    base64Body.length > 0 &&
    base64Body.length % 4 === 0 &&
    /^[A-Za-z0-9+/]+={0,2}$/.test(base64Body)
  ) {
    return pemToDer(text);
  }

  return data;
}

/**
 * Get a unique key for a certificate (issuer + serial).
 */
function getSerialKey(cert: pkijs.Certificate): string {
  const issuer = cert.issuer.toSchema().toBER(false);
  const serial = cert.serialNumber.valueBlock.valueHexView;

  return `${bytesToHex(new Uint8Array(issuer))}:${bytesToHex(new Uint8Array(serial))}`;
}

/**
 * Check if a certificate is self-signed.
 */
function isSelfSigned(cert: pkijs.Certificate): boolean {
  return sameName(cert.subject, cert.issuer);
}

/** Check if a DER-encoded certificate is self-signed, so nothing can revoke it. */
export function isRootCertificate(der: Uint8Array): boolean {
  return isSelfSigned(parseCertificate(der));
}

function sameName(
  a: pkijs.RelativeDistinguishedNames,
  b: pkijs.RelativeDistinguishedNames,
): boolean {
  const name = (value: pkijs.RelativeDistinguishedNames) =>
    bytesToHex(new Uint8Array(value.toSchema().toBER(false)));

  return name(a) === name(b);
}

/**
 * Get CA Issuers URL from certificate's AIA extension.
 *
 * Uses pkijs.InfoAccess for parsing.
 */
function getCaIssuersUrl(cert: pkijs.Certificate): string | null {
  const aiaExtension = cert.extensions?.find(ext => ext.extnID === OID_AUTHORITY_INFO_ACCESS);

  if (!aiaExtension) {
    return null;
  }

  try {
    const aiaAsn1 = fromBER(
      toArrayBuffer(new Uint8Array(aiaExtension.extnValue.valueBlock.valueHexView)),
    );

    if (aiaAsn1.offset === -1) {
      return null;
    }

    const infoAccess = new pkijs.InfoAccess({ schema: aiaAsn1.result });

    for (const desc of infoAccess.accessDescriptions) {
      // CA Issuers OID: 1.3.6.1.5.5.7.48.2
      if (desc.accessMethod === OID_AD_CA_ISSUERS) {
        const location = desc.accessLocation as {
          type?: number;
          value?: string;
        };
        // type 6 = uniformResourceIdentifier
        if (location.type === 6 && location.value) {
          return location.value;
        }
      }
    }
  } catch (error) {
    console.warn(`Could not parse AIA extension:`, error);
    return null;
  }

  return null;
}

/**
 * Fetch a certificate from URL.
 */
async function fetchCertificate(
  url: string,
  fetchFn: typeof globalThis.fetch,
  timeout: number,
): Promise<Uint8Array> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetchFn(url, {
      method: "GET",
      headers: {
        Accept: "application/pkix-cert, application/x-x509-ca-cert",
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }

    const data = await response.arrayBuffer();

    return normalizeCertificateEncoding(new Uint8Array(data));
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof Error && error.name === "AbortError") {
      throw new Error(`Request timed out after ${timeout}ms`, { cause: error });
    }

    throw error;
  }
}
