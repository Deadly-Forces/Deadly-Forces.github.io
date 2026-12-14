import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter/standard.css";
import "./globals.css";
import "./services.css";
import "./showcase.css";

const title = "Nikunj Kaslikar — Full-stack Developer & AI/ML Engineer";
const description =
  "Nikunj Kaslikar builds full-stack applications, real-time APIs and AI benchmarks. Explore his projects and published robotics research at SRM IST, Chennai.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Nikunj Kaslikar" }],
  metadataBase: new URL("https://nikunjkaslikar.vercel.app"),
  openGraph: {
    title,
    description,
    type: "website",
    images: [
      {
        url: "/portfolio-cover.png",
        width: 1200,
        height: 630,
        alt: "Nikunj Kaslikar · Full-stack development and applied AI",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/portfolio-cover.png"] },
};

export const viewport: Viewport = {
  themeColor: "#090b0e",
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
