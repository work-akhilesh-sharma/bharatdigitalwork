import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display"});
const body = Geist({ subsets: ["latin"], variable: "--font-body"});

export const metadata: Metadata = {
  title: "Bharat Digital Work | Build Your Brand. Create Demand.",
  description: "Content production, digital marketing and technology under one roof. Creative production by King15 Production House.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
