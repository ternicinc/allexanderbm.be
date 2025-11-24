import "./globals.css";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Allexanderb - Portfolio",
  description:
    "Minimalistisch portfolio met projecten per schooljaar en vakgebied, inclusief cv en contactinformatie.",
  metadataBase: new URL("https://allexanderb.be"),
  openGraph: {
    title: "Allexanderb - Portfolio",
    description:
      "Projecten uitgesplitst per schooljaar en vakgebied, plus cv en contactgegevens.",
    url: "https://allexanderb.be",
    siteName: "Allexanderb - Portfolio",
    locale: "nl_NL",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="bg-zand text-inkt font-sans antialiased">
        <SiteHeader />
        <div className="mx-auto min-h-[calc(100vh-140px)] max-w-5xl px-6 py-12">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}

