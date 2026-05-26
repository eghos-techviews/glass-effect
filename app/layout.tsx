import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glass Card",
  description: "Glass card component",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
