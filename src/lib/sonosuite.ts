import { randomBytes } from "node:crypto";
import { SignJWT } from "jose";

export async function portalRedirect(
  user: { id: string; email?: string; email_confirmed_at?: string; is_anonymous?: boolean },
  returnTo: unknown,
  origin: string,
  secret: string,
) {
  if (!user.id || !user.email || !user.email_confirmed_at || user.is_anonymous) {
    throw new Error("Verified account required");
  }
  if (!["https://evamusic.sonosuite.com", "https://app.evamusicgroup.com"].includes(origin)
      || Buffer.byteLength(secret) < 32) throw new Error("Invalid SSO configuration");

  const url = new URL("/albums", origin);
  if (typeof returnTo === "string" && returnTo.length <= 2048 && URL.canParse(returnTo)) {
    const target = new URL(returnTo);
    if (target.origin === origin && !target.username && !target.password
        && !target.searchParams.has("jwt")) {
      url.searchParams.set("return_to", target.href);
    }
  }
  const token = await new SignJWT({ email: user.email, externalId: user.id })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime("60s")
    .setJti(randomBytes(16).toString("hex"))
    .sign(new TextEncoder().encode(secret));
  url.searchParams.set("jwt", token);
  return url.href;
}
