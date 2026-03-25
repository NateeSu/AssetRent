import type { Metadata } from "next";
import { Sarabun } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sarabun = Sarabun({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["thai", "latin"],
  variable: "--font-sarabun",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AssetRent | เช่าอสังหาริมทรัพย์ NT คุณภาพดี",
  description:
    "แพลตฟอร์มค้นหาและเช่าอสังหาริมทรัพย์จาก NT ครอบคลุมพื้นที่ชลบุรีและพัทยา ดูข้อมูลจริง พิกัดแม่นยำ สมัครเช่าออนไลน์ได้ทันที",
  keywords: "เช่าที่ดิน, อสังหาริมทรัพย์ NT, ที่ดินชลบุรี, พัทยา, เช่าพื้นที่",
  openGraph: {
    title: "AssetRent | เช่าอสังหาริมทรัพย์ NT",
    description: "ค้นหาและเช่าอสังหาริมทรัพย์คุณภาพในชลบุรีและพัทยา",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${sarabun.variable} h-full`}>
      <body
        style={{ fontFamily: "var(--font-sarabun), 'Sarabun', sans-serif" }}
        className="min-h-full flex flex-col bg-gray-50"
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
