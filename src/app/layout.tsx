import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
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
  themeColor: "#ecf0f1",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSans.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body className="flex min-h-svh flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
