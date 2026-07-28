import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jamie Zhang — Two Lenses, One Builder",
  description:
    "Meet Jamie Zhang through two lenses: a non-linear independent builder, and the creator building SubMemo.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script id="legacy-hash-routes" strategy="beforeInteractive">
          {`
            if (window.location.pathname === "/" && window.location.hash.toLowerCase() === "#submemo") {
              window.location.replace("/submemo");
            }
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
