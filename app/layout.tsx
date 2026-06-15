import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CookieBanner } from "@/components/cookie-banner";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "España Sailing - Descubre la Vela y el Yachting",
  description:
    "Explora el mundo de la vela y el yachting en España. Aprende técnicas, historia, tipos de navegación y todo sobre la cultura náutica española.",
  keywords: [
    "vela",
    "yachting",
    "navegación",
    "España",
    "mar",
    "océano",
    "barcos",
  ],
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#0a1e2e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${inter.variable} bg-background`}
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        <CookieBanner />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
