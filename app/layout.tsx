import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains",
});

const title = "LogAI | AI-powered logging (concept by MD Studio)";
const description =
  "LogAI is a concept design for an AI-powered logging and observability tool. It flags unusual behaviour, points to the likely root cause and lets you search logs in plain English.";

export const metadata: Metadata = {
  metadataBase: new URL("https://logai-logging.netlify.app"),
  title,
  description,
  applicationName: "LogAI",
  authors: [{ name: "MD Studio", url: "https://michaelstudio-dev.netlify.app" }],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "LogAI",
    title,
    description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "LogAI — AI-powered logging, a concept design by MD Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05070A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body>
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
