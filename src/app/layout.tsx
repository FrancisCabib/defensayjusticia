import type { Metadata } from "next";
import { Manrope, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { StickyContact } from "@/components/ui/StickyContact";
import { ScrollProgress } from "@/components/ui/motion/ScrollProgress";
import { SmoothAnchor } from "@/components/ui/motion/SmoothAnchor";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Abogados en Copiapó | Defensa y Justicia",
  description:
    "Abogados en Copiapó con más de 1.000 casos resueltos. Derecho laboral, penal, tributario, civil y de familia en Atacama. Honorarios claros desde la primera consulta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-CL"
      className={`${manrope.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-white text-slate-900 antialiased">
        <ScrollProgress />
        <SmoothAnchor headerOffset={80} />
        {children}
        <StickyContact />
      </body>
    </html>
  );
}
