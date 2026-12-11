import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Two Realms by Raymer | Two Expressions. One Mission.",
  description:
    "Building what transforms people and systems. Interactive hub connecting Raymer Castañeda's AI & Systems Engineering portfolio and Reino en Reforma.",
  openGraph: {
    title: "Two Realms by Raymer",
    description: "Two expressions. One mission. Building what transforms people and systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-[#07080a] text-[#f4f4f6] antialiased">
        {children}
      </body>
    </html>
  );
}
