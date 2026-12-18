# EVA authentication and SonoSuite SSO

The existing public site continues to link directly to SonoSuite until the new authentication flow has been tested. SSO availability does not mean the live redirect should be activated yet.

## Implementation stages

1. Configure an identity provider (proposed: Supabase Auth) with email confirmation, password reset and production email delivery.
2. Build branded login and registration routes. Verify sessions and confirmed email on the server.
3. Use the server-only JWT utility with the authenticated identity's immutable ID and verified email. The identity must never come from form or query parameters. The JWT is a short-lived bearer credential; do not log it, cache redirects, or disclose the shared secret.
4. Confirm how existing SonoSuite users are matched, including accounts with changed email addresses, and test the mapping using approved test accounts. Confirm contract acceptance and account verification behavior.
5. Implement logout on both systems, validate the dedicated admin login, and document rollback.
6. Only then enable live SSO redirects with the agreed settings.

## SonoSuite settings (after successful testing)

- Login URL: https://evamusicgroup.com/login (not deployed yet)
- Logout URL: https://evamusicgroup.com/logout (not deployed yet)
- Shared secret: provision securely in the portal and server environment, never in Git or chat.
- Admin access: https://app.evamusicgroup.com/sonosuite-login
- Token endpoint: https://app.evamusicgroup.com/albums?jwt=...

## Validation

Run `node --test tests/sonosuite-sso.test.mjs` to check claims, signature, expiry, unique token IDs and return destination validation. These are isolated unit tests, not proof of successful SonoSuite login.

Do not use an online JWT builder with the real shared secret. The server must issue tokens only for authenticated, verified identities, and responses must use no-store and a restrictive referrer policy. No custom distribution API or dashboard is needed.
