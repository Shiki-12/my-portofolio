import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#65c9c7",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://fatargz.my.id"),
  title: "Fatar Gaza — Frontend Developer & DevOps",
  description:
    "Fatar Gaza (Shiki-12) — Frontend Developer & DevOps student portfolio featuring Next.js projects, skills, and Hatsune Miku UI.",
  keywords: [
    "Fatar Gaza",
    "fatargz",
    "Shiki-12",
    "Frontend Developer",
    "DevOps",
    "Next.js Portfolio",
    "SMKN 1 Cibinong",
  ],
  authors: [{ name: "Fatar Gaza", url: "https://fatargz.my.id" }],
  creator: "Fatar Gaza",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://fatargz.my.id",
  },
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/assets/img/icons/favicon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        url: "/assets/img/icons/favicon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/assets/img/icons/favicon.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: ["/assets/img/icons/favicon.ico", "/favicon.ico"],
    apple: [
      {
        url: "/assets/img/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    url: "https://fatargz.my.id",
    siteName: "Fatar Gaza Portfolio",
    title: "Fatar Gaza — Frontend Developer & DevOps",
    description: "Wanting to be a skilled programmer, but reluctant to code.",
    images: [
      {
        url: "/assets/img/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Fatar Gaza — Frontend Developer & DevOps Hatsune Miku Portfolio Cover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fatar Gaza — Frontend Developer & DevOps",
    description: "Wanting to be a skilled programmer, but reluctant to code.",
    images: ["/assets/img/og-cover.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
