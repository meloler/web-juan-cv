import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050608",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const coolvetica = localFont({
  src: "./fonts/Coolvetica-Rg.otf",
  variable: "--font-coolvetica",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://web-juan-cv.vercel.app"),
  title: "Juan Salán Vila | Consultoría Tecnológica, Automatización e IA Aplicada",
  description:
    "Ayudo a empresas a trabajar mejor gracias a la tecnología. Consultoría tecnológica, automatización, IA aplicada, operaciones, producto y docencia universitaria en Las Palmas de Gran Canaria.",
  openGraph: {
    title: "Juan Salán Vila | Consultoría Tecnológica, Automatización e IA Aplicada",
    description:
      "Conecto negocio, personas, datos e inteligencia artificial para simplificar procesos, automatizar tareas y construir soluciones digitales prácticas.",
    url: "https://web-juan-cv.vercel.app",
    siteName: "Juan Salán Vila",
    locale: "es_ES",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-theme="dark"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${coolvetica.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#050608] text-[#f2f4f8] antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
