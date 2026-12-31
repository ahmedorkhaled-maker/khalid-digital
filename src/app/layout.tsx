import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Khalid Digital Marketing Agency — Somalia",
  description:
    "Editorial web design, SEO, Google Ads & PPC, and performance marketing built for growth across Somalia. Based in Ceerigaabo, Somalia.",
  keywords: [
    "Digital Marketing Agency Somalia",
    "Ceerigaabo",
    "SEO Somalia",
    "Web Design Somalia",
    "Google Ads PPC",
    "Khalid Digital Marketing",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-warm-off-white font-body text-deep-navy selection:bg-burnt-rust selection:text-white">
        {children}
      </body>
    </html>
  );
}
