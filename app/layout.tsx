import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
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
  themeColor: "#14211C",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${geist.variable} ${geistMono.variable} bg-night antialiased`}
    >
      <body className="min-h-dvh bg-night">{children}</body>
    </html>
  );
}
