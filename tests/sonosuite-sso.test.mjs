import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { buildSonoSuiteRedirect } from "../src/lib/sonosuite-sso.mjs";

const config = { secret: "test-only-secret-not-for-production-12345", portalUrl: "https://app.evamusicgroup.com", now: 1800000000 };
const user = { email: "artist@example.invalid", externalId: "stable-user-id" };

test("creates a short-lived, correctly signed HS256 JWT with all five required claims", () => {
  const url = new URL(buildSonoSuiteRedirect(user, config));
  assert.equal(url.origin + url.pathname, config.portalUrl + "/albums");
  const [header, payload, signature] = url.searchParams.get("jwt").split(".");
  assert.deepEqual(JSON.parse(Buffer.from(header, "base64url")), { typ: "JWT", alg: "HS256" });
  const claims = JSON.parse(Buffer.from(payload, "base64url"));
  assert.deepEqual(Object.keys(claims).sort(), ["email", "exp", "externalId", "iat", "jti"]);
  assert.equal(claims.email, user.email);
  assert.equal(claims.externalId, user.externalId);
  assert.equal(claims.iat, config.now);
  assert.equal(claims.exp, config.now + 60);
  assert.match(claims.jti, /^[0-9a-f]{32}$/);
  assert.equal(signature, createHmac("sha256", config.secret).update(header + "." + payload).digest("base64url"));
  assert.notEqual(buildSonoSuiteRedirect(user, config), url.href);
});

test("only forwards same-origin absolute return destinations", () => {
  const safe = config.portalUrl + "/albums/123";
  assert.equal(new URL(buildSonoSuiteRedirect({ ...user, returnTo: safe }, config)).searchParams.get("return_to"), safe);
  for (const returnTo of ["https://evil.example/", "//evil.example", config.portalUrl + ".evil.example/", config.portalUrl + "/albums?jwt=old", "javascript:alert(1)"]) {
    assert.equal(new URL(buildSonoSuiteRedirect({ ...user, returnTo }, config)).searchParams.has("return_to"), false);
  }
});

test("rejects missing credentials and invalid identity inputs", () => {
  assert.throws(() => buildSonoSuiteRedirect(user, { ...config, secret: "" }));
  assert.throws(() => buildSonoSuiteRedirect(user, { ...config, portalUrl: "http://app.evamusicgroup.com" }));
  assert.throws(() => buildSonoSuiteRedirect({ ...user, externalId: "" }, config));
  assert.throws(() => buildSonoSuiteRedirect({ ...user, email: "not-an-email" }, config));
});
