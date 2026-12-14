import type { Metadata } from "next";

import Header from "../components/Header";
import Footer from "../components/Footer";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Din Mægler | Find din drømmebolig",
    template: "%s | Din Mægler",
  },
  description:
    "Find din drømmebolig hos Din Mægler. Se boliger til salg, find din ejendomsmægler og få professionel rådgivning.",
  keywords: [
    "Din Mægler",
    "Boliger til salg",
    "Ejendomsmægler",
    "Roskilde",
    "Boligkøb",
    "Boligsalg",
  ],
  openGraph: {
    title: "Din Mægler",
    description: "Find din drømmebolig hos Din Mægler.",
    locale: "da_DK",
    type: "website",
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
    <html lang="da" data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col">

        <Header />

        <div className="flex-1">
          {children}
        </div>

        <Footer />

      </body>
    </html>
  );
}