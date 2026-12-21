import type { Metadata } from "next";
import { Lato, Source_Serif_4 } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ActionCluster } from "@/components/ActionCluster";
import { COMPANY_CITY, COMPANY_NAME } from "@/lib/company";
import "./globals.css";

const display = Source_Serif_4({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kadofa.com"),
  title: `${COMPANY_NAME} — AI and blockchain`,
  description: `${COMPANY_NAME} is a ${COMPANY_CITY} company focused on AI systems and blockchain products.`,
  openGraph: {
    title: COMPANY_NAME,
    description: "AI and blockchain, built for real work.",
    url: "https://kadofa.com",
    siteName: COMPANY_NAME,
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ActionCluster />
      </body>
    </html>
  );
}
