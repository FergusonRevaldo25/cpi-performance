import { Anton, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--f-display" });
const inter = Inter({ subsets: ["latin"], variable: "--f-body" });
export const metadata = { title: "CPI Performance Innovation", description: "ECU & TCU software tuning, South Africa." };
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body><Header />{children}<Footer />
        <a className="wa" href="https://api.whatsapp.com/send/?phone=27845014334&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </body>
    </html>
  );
}
