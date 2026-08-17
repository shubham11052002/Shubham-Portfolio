import type { Metadata } from "next";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { ThemeScript } from "@/components/theme-script";

const siteUrl = "https://shubhamsharma.dev"; // TODO: replace with the real deployed domain

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Shubham Sharma | Full-Stack Developer",
  description:
    "Full-Stack Developer specializing in React, Next.js, Node.js and modern web applications.",
  keywords: [
    "Shubham Sharma",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "JavaScript Developer",
    "Frontend Developer",
  ],
  authors: [{ name: "Shubham Sharma" }],
  creator: "Shubham Sharma",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Shubham Sharma | Full-Stack Developer",
    description:
      "Full-Stack Developer specializing in React, Next.js, Node.js and modern web applications.",
    url: siteUrl,
    siteName: "Shubham Sharma — Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham Sharma | Full-Stack Developer",
    description:
      "Full-Stack Developer specializing in React, Next.js, Node.js and modern web applications.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
