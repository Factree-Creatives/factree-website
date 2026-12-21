import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

const siteUrl = "https://www.factreesg.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Factree Creatives | Full-service creative agency in Singapore",
    template: "%s | Factree Creatives",
  },
  description:
    "Full-service creative agency in Singapore. Graphic design, copywriting, video, photography and events for technology, healthcare, automotive and lifestyle brands.",
  openGraph: {
    type: "website",
    siteName: "Factree Creatives",
    title: "Factree Creatives | Full-service creative agency in Singapore",
    description:
      "Full-service creative agency in Singapore. Design, copy, video, photo and events.",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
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
