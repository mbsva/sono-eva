This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## EVA client portal

Copy `.env.example` to `.env.local`. By default Login uses https://app.evamusicgroup.com/ and signup uses https://app.evamusicgroup.com/users/register. Keep the three public portal URLs configured for fallback.

### Optional EVA sign-in

Keep `NEXT_PUBLIC_EVA_SSO=false` until a separate staging environment has passed end-to-end testing. The branded forms use Supabase Auth for email verification and passwords. SonoSuite owns the portal session. Existing SonoSuite passwords are not transferred.

1. Use a dedicated Supabase project. Enable email/password and mandatory email confirmation, disable anonymous sign-in and unused providers, set a minimum password length of 12, configure SMTP and rate limits. Include the numeric code `{{ .Token }}` in both Confirm signup and Reset password templates. Set the site URL to the corresponding EVA environment.
2. Set the public project URL and publishable key from `.env.example`. Keep service keys out of this application. Configure a random shared secret of at least 32 bytes in server secrets and SonoSuite only. Confirm the tenant origin with SonoSuite. Use isolated test accounts and credentials. Avoid logging authorization headers, response bodies or JWT URLs.
3. On staging, build with `NEXT_PUBLIC_EVA_SSO=true` and run Next.js with a server runtime. In SonoSuite Setup → 3rd Party → SSO, use the EVA site's `/login` URL for login and its root URL for logout. Verify administrator access through `/sonosuite-login` before activation.
4. Test new and existing account mapping with SonoSuite before enabling public registration. The server exchanges a verified Supabase identity for a 60-second HS256 token with the Supabase ID as externalId. First access may create a portal account. Check duplicate email handling, email changes, registration terms, password recovery, return links and logout. Obtain approval before production activation.
5. To roll back, disable SonoSuite redirection first and rebuild with the flag off. Run `node --experimental-strip-types --test tests/sonosuite.test.mjs` on Node 22.6+ for local token checks.

## Public contact and legal links

Set `NEXT_PUBLIC_CONTACT_EMAIL` to the verified EVA business email. The default contact email is info@evamusicgroup.com, as configured in the portal. Approved legal documents and real social URLs must be added before public launch.

## Pre-launch checklist

Run `npm ci`, `npm run lint`, `npm run build` and `npm run start`. Check navigation, keyboard access, FAQ, artwork and mobile widths 375/768/1024/1440px. Confirm the login and registration flow with SonoSuite, actual pricing, public business email and approved legal documents before launch.
