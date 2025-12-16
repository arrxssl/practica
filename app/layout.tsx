import "./globals.css";
import type { ReactNode } from "react";
import { Montserrat } from "next/font/google";
import { Header } from "../components/header";
import { Footer } from "../components/footer";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: "GardenForge",
  description: "Магазин садовых инструментов",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={montserrat.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
