import { createHmac, randomBytes } from "node:crypto";

// Server-only utility. Call exclusively after verifying an authenticated user's
// session and confirmed email with the identity provider. Never accept identity
// claims supplied by a browser, and never expose the signing secret to clients.
export function buildSonoSuiteRedirect({ email, externalId, returnTo }, { secret, portalUrl, now = Math.floor(Date.now() / 1000) }) {
  if (typeof secret !== "string" || secret.length < 32) throw new Error("SSO secret must be configured securely");
  if (typeof email !== "string" || !email || email.length > 255 || !/^[^\s@]+@[^\s@]+$/.test(email)) throw new Error("Invalid verified email");
  if (typeof externalId !== "string" || !externalId || externalId.length > 255) throw new Error("Invalid stable user ID");
  if (!Number.isSafeInteger(now) || now <= 0) throw new Error("Invalid timestamp");
  const portal = new URL(portalUrl);
  if (portal.protocol !== "https:" || portal.username || portal.password || portal.pathname !== "/" || portal.search || portal.hash) throw new Error("Invalid portal origin");
  const target = new URL("/albums", portal);
  const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const header = encode({ typ: "JWT", alg: "HS256" });
  const payload = encode({ iat: now, exp: now + 60, jti: randomBytes(16).toString("hex"), email, externalId });
  const unsigned = header + "." + payload;
  const signature = createHmac("sha256", secret).update(unsigned).digest("base64url");
  target.searchParams.set("jwt", unsigned + "." + signature);
  if (returnTo) {
    try {
      const destination = new URL(returnTo);
      if (destination.origin === portal.origin && !destination.username && !destination.password && !destination.searchParams.has("jwt") && !destination.searchParams.has("return_to")) {
        target.searchParams.set("return_to", destination.href);
      }
    } catch {
      // Invalid or external destinations are ignored.
    }
  }
  return target.href;
}
