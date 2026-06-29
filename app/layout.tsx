import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammed Muflim Subair | Python Developer & AI/ML Engineer",
  description:
    "Portfolio of Muhammed Muflim Subair — Python Developer & AI/ML Engineer specializing in RAG & LLM Systems, Backend Engineering, and Intelligent Automation.",
  keywords: [
    "Python Developer",
    "AI/ML Engineer",
    "RAG & LLM Systems",
    "Backend Engineering",
    "FastAPI",
    "Django",
    "Next.js",
    "n8n",
    "Portfolio"
  ],
  authors: [{ name: "Muhammed Muflim Subair" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">

      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          antialiased
          bg-black
          text-white
          scroll-smooth
        `}
      >

        {children}

      </body>

    </html>
  );
}