import type { Metadata } from "next";
import "./globals.scss";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://whitepace.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Whitepace - SaaS Landing Page",
    template: "%s | Whitepace"
  },
  description:
    "Whitepace helps teams organize projects, notes, and workflows in one collaborative workspace.",
  applicationName: "Whitepace",
  keywords: ["Whitepace", "SaaS", "project management", "collaboration", "workspace"],
  authors: [{ name: "Whitepace" }],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Whitepace",
    title: "Whitepace - SaaS Landing Page",
    description:
      "A collaborative workspace landing page for teams that manage projects, notes, and workflows."
  },
  twitter: {
    card: "summary_large_image",
    title: "Whitepace - SaaS Landing Page",
    description:
      "A collaborative workspace landing page for teams that manage projects, notes, and workflows."
  },
  icons: {
    icon: "/favicon.svg"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
