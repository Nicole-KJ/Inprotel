import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Inprotel | Liderazgo en Proyectos de Misión Crítica",
  description:
    "Inprotel se destaca por sus recursos humanos, capacitados y con experiencia sobresaliente en el sector de infraestructura y telecomunicaciones. Mantenimiento de UPS, plantas eléctricas, aire acondicionado de precisión y más.",
  keywords: [
    "Inprotel",
    "infraestructura crítica",
    "telecomunicaciones",
    "UPS",
    "plantas eléctricas",
    "aire acondicionado de precisión",
    "mantenimiento industrial",
    "Nicaragua",
  ],
  openGraph: {
    title: "Inprotel | Liderazgo en Proyectos de Misión Crítica",
    description:
      "Infraestructura crítica y telecomunicaciones: mantenimiento, diseño e implementación con equipos de alto desempeño.",
    locale: "es_NI",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
