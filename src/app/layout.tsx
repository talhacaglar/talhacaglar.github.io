import type { Metadata, Viewport } from "next";
import { Fragment_Mono, Hanken_Grotesk } from "next/font/google";
import { Bar } from "@/components/Bar";
import { FieldFooter } from "@/components/FieldFooter";
import "./globals.css";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Everything that is data: dates, stacks, commands. The emblems draw with it too. */
const fragmentMono = Fragment_Mono({
  variable: "--font-fragment",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
});

const title = "Talha Çağlar · AI Engineering Portfolio";
const description =
  "Final-year computer engineering student who loves building apps, tools and projects with AI, and is always open to learning something new.";

export const metadata: Metadata = {
  title: { default: title, template: "%s · Talha Çağlar" },
  description,
  metadataBase: new URL("https://talhacaglar.github.io"),
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Talha Çağlar", url: "https://talhacaglar.github.io" }],
  creator: "Talha Çağlar",
  keywords: [
    "Talha Çağlar",
    "AI engineering",
    "LLM applications",
    "Model Context Protocol",
    "structured output",
    "Python",
    "FastAPI",
    "Pydantic",
    "open source",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Talha Çağlar",
    url: "/",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${hanken.variable} ${fragmentMono.variable}`}>
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Bar />
        {children}
        <FieldFooter />
      </body>
    </html>
  );
}
