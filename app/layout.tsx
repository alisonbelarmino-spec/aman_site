import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/data/site";
import "./globals.css";
const body = localFont({
  src: "./fonts/body.woff2",
  weight: "100 900",
  variable: "--body",
});
const display = localFont({
  src: "./fonts/display.woff2",
  weight: "800",
  style: "italic",
  variable: "--display",
});
const title = "Atlética Mata Norte | AMAN • UPE";
const description =
  "Conheça a Atlética Mata Norte, suas modalidades e eventos. Esporte, integração e representatividade na UPE Mata Norte.";
export const metadata: Metadata = {
  metadataBase: new URL(site.dominio),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    siteName: "AMAN",
    locale: "pt_BR",
    images: [
      {
        url: "/images/aman-social.jpg",
        width: 1200,
        height: 630,
        alt: "Atlética Mata Norte e seu dragão",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/aman-social.jpg"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body
        className={
          body.className + " " + body.variable + " " + display.variable
        }
      >
        {children}
      </body>
    </html>
  );
}
