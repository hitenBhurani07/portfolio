import type { Metadata } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { NoiseOverlay } from "@/components/NoiseOverlay";
import { CustomCursor } from "@/components/CustomCursor";
import { BootCurtain } from "@/components/BootCurtain";
import { CommandPalette } from "@/components/CommandPalette";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SoundProvider } from "@/lib/soundEngine";
import { SystemHud } from "@/components/SystemHud";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Hiten Bhurani — Computer Engineer | Full-Stack & AI Systems",
  description:
    "Final-year Computer Engineering student at VESIT Mumbai (8.37 CGPA). Building production-grade AI pipelines, full-stack platforms, and decentralized architectures.",
  openGraph: {
    title: "Hiten Bhurani — Computer Engineer | Full-Stack & AI Systems",
    description:
      "Production-grade AI pipelines, full-stack platforms, and decentralized architectures engineered by Hiten Bhurani.",
    type: "website",
    locale: "en_IN",
    siteName: "Hiten Bhurani Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hiten Bhurani — Computer Engineer | Full-Stack & AI Systems",
    description:
      "Building production-grade AI pipelines, full-stack platforms, and decentralized architectures.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground flex flex-col overflow-x-hidden">
        <ThemeProvider>
          <SoundProvider>
            <BootCurtain />
            <CommandPalette />
            <SmoothScrollProvider>
              <CustomCursor />
              <SystemHud />
              <NoiseOverlay />
              <div className="relative z-10 flex min-h-screen flex-col">
                {children}
              </div>
            </SmoothScrollProvider>
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
