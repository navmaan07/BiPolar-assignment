import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import { LayerProvider } from "@/context/LayerContext";
import { StageCanvas } from "@/components/ui/StageCanvas";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bipolar Factory | Industrial Intelligence",
  description: "Architecting resilient intelligence systems for the industrial vanguard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="bg-transparent text-foreground min-h-[400vh] selection:bg-accent-blue selection:text-black">
        <LayerProvider>
          <SmoothScroll>
            <StageCanvas />
            <main className="relative z-10 w-full">
              {children}
            </main>
          </SmoothScroll>
        </LayerProvider>
      </body>
    </html>
  );
}
