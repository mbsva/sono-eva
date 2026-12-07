const portalUrl = process.env.NEXT_PUBLIC_CLIENT_PORTAL_URL || "https://app.evamusicgroup.com/";

export const clientPortal = {
  login: process.env.NEXT_PUBLIC_LOGIN_URL || portalUrl,
  signup: process.env.NEXT_PUBLIC_SIGNUP_URL || new URL('/users/register', portalUrl).href,
};
