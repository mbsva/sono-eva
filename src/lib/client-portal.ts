const portalUrl = process.env.NEXT_PUBLIC_CLIENT_PORTAL_URL || "https://app.evamusicgroup.com/";

export const hostedPortal = {
  login: process.env.NEXT_PUBLIC_LOGIN_URL || portalUrl,
  signup: process.env.NEXT_PUBLIC_SIGNUP_URL || new URL('/users/register', portalUrl).href,
};

export const useEvaLogin = process.env.NEXT_PUBLIC_EVA_SSO === "true";
export const clientPortal = useEvaLogin
  ? { login: "/login", signup: "/register" }
  : hostedPortal;
