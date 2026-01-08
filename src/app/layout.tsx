import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "प्रभाग क्रमांक 20 - डेमो मतदान यंत्र",
  description:
    "छत्रपती संभाजी नगर महानगरपालिका निवडणूक २०२६ - भारतीय जनता पार्टी",
  keywords: ["voting", "demo", "EVM", "election", "BJP", "मतदान"],
  authors: [{ name: "Vote App" }],
  openGraph: {
    title: "प्रभाग क्रमांक 20 - डेमो मतदान यंत्र",
    description:
      "छत्रपती संभाजी नगर महानगरपालिका निवडणूक २०२६ - भारतीय जनता पार्टी",
    type: "website",
    locale: "mr_IN",
    siteName: "डेमो मतदान यंत्र",
  },
  twitter: {
    card: "summary_large_image",
    title: "प्रभाग क्रमांक 20 - डेमो मतदान यंत्र",
    description: "डेमो मतदान यंत्र",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr" translate="no">
      <head>
        <meta name="google" content="notranslate" />
        <meta httpEquiv="Content-Language" content="mr" />
      </head>
      <body>{children}</body>
    </html>
  );
}
