import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Din Mægler",
  description: "Find din drømmebolig hos Din Mægler",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da">
      <body>{children}</body>
    </html>
  );
}