"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import { hostedPortal, useEvaLogin } from "@/lib/client-portal";

type Mode = "login" | "register" | "forgot-password";
const titles = {
  login: "Welcome back.",
  register: "Create your account.",
  "forgot-password": "Reset your password.",
  verify: "Check your email.",
  reset: "Choose a new password.",
  done: "Password updated.",
};
const field = "mt-2 block w-full rounded-xl border border-white/25 bg-[#061327] px-4 py-3 text-base font-normal outline-offset-4 focus:outline-2 focus:outline-blue-400";

export function AccountForm({ mode }: { mode: Mode }) {
  const [step, setStep] = useState<keyof typeof titles>(mode);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [auth] = useState(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    return useEvaLogin && url && key ? createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    }).auth : null;
  });
  const recovery = mode === "forgot-password";
  const initial = step === mode || step === "login";
  const actions = {
    login: "Log in", register: "Create account", "forgot-password": "Send reset code",
    verify: "Verify email", reset: "Save password", done: "Log in",
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auth || busy) return;
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    setBusy(true);
    setError("");
    try {
      if (step === "forgot-password" || step === "register") {
        const result = recovery
          ? await auth.resetPasswordForEmail(email)
          : await auth.signUp({ email, password });
        if (result.error) {
          setError("Could not start this request. Check your details or try again later.");
          return;
        }
        setStep("verify");
        return;
      }
      if (step === "reset") {
        const result = await auth.updateUser({ password });
        if (result.error) {
          setError("Could not save that password. Try a different password or request a new code.");
          return;
        }
        await auth.signOut({ scope: "local" });
        setStep("done");
        return;
      }
      const { data, error } = step === "verify"
        ? await auth.verifyOtp({ email, token: String(form.get("code")).trim(), type: recovery ? "recovery" : "email" })
        : await auth.signInWithPassword({ email, password });
      if (error || !data.session) {
        setError(step === "verify" ? "Invalid or expired code. Check your email or start again." : "Check your email and password and confirm your email before logging in.");
        return;
      }
      if (recovery) {
        setStep("reset");
        return;
      }
      const response = await fetch("/api/sso", {
        method: "POST",
        headers: { Authorization: "Bearer " + data.session.access_token, "Content-Type": "application/json" },
        body: JSON.stringify({ returnTo: new URLSearchParams(location.search).get("return_to") }),
      });
      if (!response.ok) {
        setStep("login");
        setError("Portal access is unavailable. Please log in again later.");
        return;
      }
      location.replace((await response.json()).redirect);
    } catch {
      setError("Connection failed. Please try again or log in if you already verified your email.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main id="main-content" tabIndex={-1} className="relative isolate grid min-h-svh bg-[#020817] text-white lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <Image src="/artwork/dreams.png" alt="" fill sizes="50vw" loading="eager" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#020817]" />
      </div>
      <div className="flex items-center justify-center bg-[radial-gradient(ellipse_at_top_right,#102956,transparent_65%)] px-6 py-12">
        <div className="w-full max-w-md">
          <Link href="/" className="font-display text-xl font-semibold">EVA Music Group</Link>
          <p className="mt-14 text-xs font-bold tracking-[0.22em] text-blue-300">ARTIST &amp; LABEL PORTAL</p>
          <h1 aria-live="polite" className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{titles[step]}</h1>
          {!auth ? (
            <div className="mt-7">
              <p className="text-slate-300">Continue in the EVA portal to {mode === "register" ? "register" : recovery ? "recover your account" : "log in"}.</p>
              <a className="button button-primary mt-6 w-full" href={mode === "register" ? hostedPortal.signup : hostedPortal.login}>Open EVA portal →</a>
            </div>
          ) : step === "done" ? <Link className="button button-primary mt-8 w-full" href="/login">Log in</Link> : (
            <form key={step} method="post" onSubmit={submit} className="mt-8 grid gap-5 text-sm font-semibold">
              {initial && <label>Email address<input className={field} type="email" autoComplete="email" required maxLength={255} value={email} onChange={e => setEmail(e.target.value.trim())} /></label>}
              {step === "verify" && <label>Enter the code sent to {email} if your request was accepted.
                <input className={field} name="code" inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{6,10}" />
              </label>}
              {(step === "login" || step === "register" || step === "reset") && <label>
                {step === "login" ? "Password" : "Password (at least 12 characters)"}
                <input className={field} type="password" name="password" required minLength={step === "login" ? 1 : 12} autoComplete={step === "login" ? "current-password" : "new-password"} />
              </label>}
              {step === "login" && <Link href="/forgot-password" className="justify-self-end text-blue-300">Forgot password?</Link>}
              {error && <p role="alert" className="text-rose-200">{error}</p>}
              <button disabled={busy} className="button button-primary">{busy ? "Please wait…" : actions[step]}</button>
              {step === "verify" && <button type="button" disabled={busy} onClick={() => { setError(""); setStep(mode); }}>Start again</button>}
            </form>
          )}
          {step !== "done" && <p className="mt-8 text-sm text-slate-300">
            {mode === "login" ? "New to EVA? " : "Already have an account? "}
            <Link className="font-semibold text-blue-300 underline underline-offset-4" href={mode === "login" ? "/register" : "/login"}>{mode === "login" ? "Create account" : "Log in"}</Link>
          </p>}
        </div>
      </div>
    </main>
  );
}
