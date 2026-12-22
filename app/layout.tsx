import type { Metadata, Viewport } from "next";
import { Anton } from "next/font/google";
import Script from "next/script";
import "./globals.css";

// Manual de marca: Anton para titulares. next/font la incrusta al compilar, así que funciona sin señal.
const anton = Anton({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-anton" });

export const metadata: Metadata = {
  title: "Campo · Arenera Hato Viejo",
  description: "Inspección preoperacional y registro de extracción de la retroexcavadora.",
  icons: { icon: "/logo-ahv-azul.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0c3246",
  // al abrir el teclado en pantalla (Android) el layout se encoge en vez de quedar tapado
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // suppressHydrationWarning: el SDK de Telegram escribe variables CSS en <html> antes de hidratar
  return (
    <html lang="es" className={`${anton.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="h-full font-sans">
        {children}
        {/* SDK de Telegram Mini Apps: debe estar antes de hidratar para leer initData */}
        <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
