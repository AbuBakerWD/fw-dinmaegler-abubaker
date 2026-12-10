import type { Metadata } from "next";

import Header from "../components/Header";
import Footer from "../components/Footer";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Din Mægler",
    template: "%s | Din Mægler",
  },

  description:
    "Find din drømmebolig hos Din Mægler. Se boliger til salg og kontakt vores ejendomsmæglere.",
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