import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cairo } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Toast from "@/components/Toast";
import { SITE } from "@/data/site";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} – بغداد`,
    template: `%s | ${SITE.shortName}`,
  },
  description:
    "جملة نظوري للاكسسوارات الموبايل في بغداد – باب الشرقي: شواحن، كيبلات، سماعات، كفرات وإكسسوارات موبايل بالجملة. اطلب عبر واتساب.",
  openGraph: {
    title: SITE.name,
    description: SITE.tagline,
    locale: "ar_IQ",
    type: "website",
    images: ["/images/products/032.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1b33",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="antialiased">
        <CartProvider>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <Toast />
        </CartProvider>
      </body>
    </html>
  );
}
