import Script from "next/script";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = { title: "NAD Technologies", icons: "/favicon.ico" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="js" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" />
        {site.css.map((href) => (
          <link key={href} rel="stylesheet" href={href} precedence="default" />
        ))}
      </head>
      <body suppressHydrationWarning>
        <script src="/demo-form.js" async />
        <div id="wrapper" suppressHydrationWarning>
          <div suppressHydrationWarning style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: site.header }} />
          {children}
          <div suppressHydrationWarning style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: site.footer }} />
        </div>
        <div suppressHydrationWarning style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: site.extras + site.scripts }} />
        <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
