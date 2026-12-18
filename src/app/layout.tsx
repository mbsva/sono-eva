import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://evamusicgroup.com"),
  title: "EVA Music Group | Music Distribution for Artists & Labels",
  description: "Distribute your music worldwide, manage releases and access royalty reports with EVA Music Group.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "EVA Music Group",
    title: "EVA Music Group | Music Distribution",
    description: "Digital music distribution for independent artists and labels.",
    images: [{ url: "/artwork/same-music.png", alt: "EVA Music Group — Same Music. A Bigger Tomorrow." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EVA Music Group | Music Distribution",
    description: "Digital music distribution for independent artists and labels.",
    images: ["/artwork/same-music.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:p-3 focus:text-slate-950">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
