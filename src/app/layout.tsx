import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "مستر كنتاكي | اطلب الآن",
  description:
    "مستر كنتاكي - أشهى وجبات الدجاج المقرمش والسندويشات. توصيل سريع في الطارمية - شارع الشهداء.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}
