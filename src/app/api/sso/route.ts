import { createClient } from "@supabase/supabase-js";
import { portalRedirect } from "@/lib/sonosuite";
import { useEvaLogin } from "@/lib/client-portal";

export async function POST(request: Request) {
  const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };
  const fail = (status: number) => new Response(null, { status, headers });
  const endpoint = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const secret = process.env.SONOSUITE_SSO_SECRET;
  const origin = process.env.SONOSUITE_SSO_ORIGIN;
  if (!useEvaLogin || !endpoint || !key || !secret || !origin) return fail(503);
  const token = request.headers.get("authorization")?.match(/^Bearer (\S+)$/)?.[1];
  if (!token) return fail(401);
  try {
    const auth = createClient(endpoint, key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    }).auth;
    const { data: { user }, error } = await auth.getUser(token);
    if (error || !user?.email_confirmed_at || !user.email || user.is_anonymous) return fail(401);
    const body = await request.json();
    const redirect = await portalRedirect(user, body?.returnTo, origin, secret);
    return Response.json({ redirect }, { headers });
  } catch {
    return fail(503);
  }
}
