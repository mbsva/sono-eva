import { AccountForm } from "@/components/account-form";

export const metadata = {
  title: "Create your account | EVA Music Group",
  robots: { index: false, follow: false },
  alternates: { canonical: "/register" },
  referrer: "no-referrer" as const,
};

export default function Page() {
  return <AccountForm mode="register" />;
}
