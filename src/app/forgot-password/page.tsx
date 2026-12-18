import { AccountForm } from "@/components/account-form";

export const metadata = {
  title: "Reset your password | EVA Music Group",
  robots: { index: false, follow: false },
  alternates: { canonical: "/forgot-password" },
  referrer: "no-referrer" as const,
};

export default function Page() {
  return <AccountForm mode="forgot-password" />;
}
