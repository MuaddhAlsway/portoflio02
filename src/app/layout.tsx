import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus Technologies — Building Products That Shape Tomorrow",
  description:
    "A premium technology company building products that shape the future. We design and engineer innovative solutions at the intersection of design, AI, and engineering.",
  keywords: [
    "technology",
    "AI",
    "product design",
    "engineering",
    "premium technology",
    "Nexus Technologies",
  ],
  openGraph: {
    title: "Nexus Technologies — Building Products That Shape Tomorrow",
    description:
      "A premium technology company building products that shape the future.",
    type: "website",
    locale: "en_US",
    siteName: "Nexus Technologies",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus Technologies — Building Products That Shape Tomorrow",
    description:
      "A premium technology company building products that shape the future.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
