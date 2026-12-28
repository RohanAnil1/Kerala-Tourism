import type { Metadata } from "next";
import { displayFont, bodyFont } from "./fonts";
import "./globals.css";
import "./field-guide.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { previewImage, SITE_NAME, SITE_URL } from "@/lib/seo";

const title = "Kerala — At Its Own Pace | Independent Travel Guide";
const description =
  "Kerala, at its own pace. Discover landscapes, everyday culture, food, and curated journeys in an independent editorial travel guide.";

// Defaults for pages without their own metadata, such as the 404 page. Canonical URLs are set per page.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: { title, description, siteName: SITE_NAME, locale: "en_US", type: "website", images: [{ url: previewImage(), alt: "Kerala backwaters" }] },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#173C32" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body
        className={`${displayFont.variable} ${bodyFont.variable} font-body antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider>
          <LanguageProvider>
            <Navbar />
            <main
              id="main-content"
              className="min-h-screen"
              tabIndex={-1}
              lang="en"
              dir="ltr"
            >
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
