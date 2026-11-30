import type { Metadata } from "next";
import Header from "@/components/sites/mypham/Header";
import Footer from "@/components/sites/mypham/Footer";
import "./globals.css";

export const metadata: Metadata = { title: { default: "NAD Technologies", template: "%s | NAD Technologies" }, description: "Gia công và phát triển mỹ phẩm cùng NAD Technologies." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600;700&display=swap" rel="stylesheet" /></head><body suppressHydrationWarning className="font-sans"><Header /><main>{children}</main><Footer /></body></html>;
}
