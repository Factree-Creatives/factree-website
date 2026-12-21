import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

const siteUrl = "https://www.factreesg.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Factree Creatives | Small team. Loud work.",
    template: "%s | Factree Creatives",
  },
  description:
    "Independent creative agency in Singapore. Graphic design, copywriting, video, photography and events for technology, healthcare, automotive and lifestyle brands.",
  openGraph: {
    type: "website",
    siteName: "Factree Creatives",
    title: "Factree Creatives | Small team. Loud work.",
    description:
      "Independent creative agency in Singapore. Design, copy, video, photo and events.",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#efece4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
