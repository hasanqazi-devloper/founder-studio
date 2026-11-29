import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import LogoPreloader from "@/components/LogoPreloader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Studio Founders | iPhone Production & Creative Studio",
    template: "%s | Studio Founders",
  },
  description:
    "Camera shy? Heavy DSLR rigs scare you? Studio Founders shoots sharp, high-converting stories on iPhone for founders, creators, and brands.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Studio Founders | iPhone Production & Creative Studio",
    description:
      "Agile iPhone visual production, direction, and content for camera-shy founders and growing brands.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`}>
      <body
        className={`${plusJakarta.className} bg-[#091315] text-[#F3E7D9] antialiased min-h-screen flex flex-col justify-between overflow-x-hidden selection:bg-[#1DB9A5] selection:text-[#091315]`}
        suppressHydrationWarning={true}
      >
        <LogoPreloader />
        <Navbar />
        <main className="flex-grow w-full relative z-10 flex flex-col items-center justify-start">
          <div className="w-full max-w-[2600px] mx-auto flex flex-col items-stretch justify-start">
            {children}
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}