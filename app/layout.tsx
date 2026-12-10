import type { Metadata } from "next";
import Header from "../app/components/header/Header";
import Footer from "../app/components/footer/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bharat Digital Work",
  description: "Bharat Digital Work",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <Header />
          <main className="main">
            <div className="container">{children}</div>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
