import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IntruX — Dashboard",
  description: "Your silent AI-powered guardian",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
