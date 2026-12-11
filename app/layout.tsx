import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gadi Srihari Reddy | Backend & AI Software Engineer",
  description:
    "Portfolio of Gadi Srihari Reddy — Computer Science undergraduate at VIT " +
    "(8.83 CGPA), backend systems, applied AI, and Information Security.",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
