import type { Metadata } from "next";
import { Syne, IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LS Pattern Systems — Прецизни CAD Услуги за Производство на Облекло",
  description:
    "Дигитализиране на кройки, градиране, marker making и плотиране. Production-ready CAD файлове за модни брандове и производители.",
  keywords: [
    "CAD услуги",
    "дигитализиране на кройки",
    "градиране на кройки",
    "garment CAD",
    "marker making",
    "apparel CAD services",
    "Lectra CAD",
    "дигитални кройки",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bg" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} ${syne.variable} ${ibmPlexMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
