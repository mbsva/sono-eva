import { AccountForm } from "@/components/account-form";

export const metadata = {
  title: "Log in | EVA Music Group",
  robots: { index: false, follow: false },
  alternates: { canonical: "/login" },
  referrer: "no-referrer" as const,
};

export default function Page() {
  return <AccountForm mode="login" />;
}
