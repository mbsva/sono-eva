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

Copy `.env.example` to `.env.local` and set the three public portal URLs. Login uses https://app.evamusicgroup.com/ and signup uses https://app.evamusicgroup.com/users/register. These URLs are public configuration, not credentials. The marketing site redirects to the existing SonoSuite portal; it does not implement local authentication or SSO. Test registration and email confirmation before launch.

## Public contact and legal links

Set `NEXT_PUBLIC_CONTACT_EMAIL` to the verified EVA business email. The default contact email is info@evamusicgroup.com, as configured in the portal. Approved legal documents and real social URLs must be added before public launch.

## Pre-launch checklist

Run `npm ci`, `npm run lint`, `npm run build` and `npm run start`. Check navigation, keyboard access, FAQ, artwork and mobile widths 375/768/1024/1440px. Confirm the login and registration flow with SonoSuite, actual pricing, public business email and approved legal documents before launch. The public website uses homepage anchors; no custom authentication or dashboard is needed.
