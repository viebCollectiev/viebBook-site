import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "viebBook",
  description: "Lehrmittel offline lesen, Aufgaben lösen und gezielt lernen. Für Mac und Android.",
  openGraph: {
    title: "viebBook",
    description: "Lehrmittel offline lesen, Aufgaben lösen und gezielt lernen. Für Mac und Android.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000319",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${inter.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
