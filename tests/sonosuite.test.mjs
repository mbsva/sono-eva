import test from "node:test";
import assert from "node:assert/strict";
import { jwtVerify } from "jose";
import { portalRedirect } from "../src/lib/sonosuite.ts";

const user = { id: "abc", email: "test@example.org", email_confirmed_at: "2026-01-01" };
const origin = "https://evamusic.sonosuite.com";
const secret = "test".repeat(10);

test("signs short-lived, unique handoffs for verified users", async () => {
  const ids = new Set();
  for (const target of [origin + "/music", "https://example.org", origin + "@example.org/", origin + "/?jwt=x"]) {
    const url = new URL(await portalRedirect(user, target, origin, secret));
    assert.equal(url.origin + url.pathname, origin + "/albums");
    assert.equal(url.searchParams.get("return_to"), target === origin + "/music" ? target : null);
    const { payload } = await jwtVerify(url.searchParams.get("jwt"), new TextEncoder().encode(secret), { algorithms: ["HS256"] });
    assert.equal(payload.externalId, user.id);
    assert.equal(payload.email, user.email);
    assert.equal(payload.exp - payload.iat, 60);
    assert.match(payload.jti, /^[a-f0-9]{32}$/);
    assert.ok(!ids.has(payload.jti));
    ids.add(payload.jti);
  }
});

test("rejects unconfirmed or anonymous accounts and invalid settings", async () => {
  for (const change of [{ email_confirmed_at: undefined }, { is_anonymous: true }, { email: "" }]) {
    await assert.rejects(portalRedirect({ ...user, ...change }, null, origin, secret));
  }
  await assert.rejects(portalRedirect(user, null, "https://example.org", secret));
  await assert.rejects(portalRedirect(user, null, origin, "short"));
});
