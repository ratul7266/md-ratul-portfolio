import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MD. RATUL — Frontend Web Developer",
  description:
    "Portfolio of MD. RATUL — React, Next.js, MERN",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-zinc-50 antialiased">
        {children}
      </body>
    </html>
  );
}
