import type { Metadata } from "next";
import { Sora, Inter, Manrope, Cormorant_Garamond, Playfair_Display, Ubuntu } from "next/font/google";
import CustomCursor from "@/components/ui/CustomCursor";
import "./globals.css";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  variable: "--font-ubuntu",
  display: "swap",
  weight: ["300", "400", "500", "700"],
  style: ["normal", "italic"],
});

const grandeur = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-grandeur",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-stats",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Terminal Labs — Engineering Intelligent Digital Products",
  description:
    "We design, build, and scale digital products powered by AI. From custom agents to full-stack WebGL platforms — Terminal Labs delivers production-ready solutions that drive measurable results.",
  keywords: [
    "AI development",
    "web development",
    "mobile apps",
    "SaaS development",
    "AI agents",
    "automation",
    "UI/UX design",
    "digital agency",
  ],
  openGraph: {
    title: "Terminal Labs — Engineering Intelligent Digital Products",
    description:
      "We design, build, and scale digital products powered by AI. From custom agents to full-stack platforms — shipped fast, built to last.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${manrope.variable} ${grandeur.variable} ${playfair.variable} ${ubuntu.variable}`}>
      <body className="font-body bg-background text-dark antialiased overflow-x-hidden selection:bg-primary/20">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
