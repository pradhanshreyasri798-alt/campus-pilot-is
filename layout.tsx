import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampusPilot AI",
  description: "Smart Academic Automation & Student Productivity Platform"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}