import type { Metadata } from "next";
import { Cormorant_Garamond, Libre_Caslon_Text, Italianno } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const script = Italianno({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "East Sacto Auto Services — The Quach Family • East Sacramento Smog & Repair Since 2003",
  description:
    "Family-owned auto repair and BAR-certified smog station in East Sacramento. 22 years on 57th Street. Honest diagnostics, fair pricing, repeat customers. Mon–Fri 8–5:30. (916) 454-4211.",
  openGraph: {
    title: "East Sacto Auto Services — The Quach Family",
    description:
      "Honest auto repair and Smog Check Certified in East Sacramento since 2003. Owned by Nhon and Diana Quach.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${script.variable} antialiased`}
    >
      <body className="grain min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}
