import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["500", "700"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-body" });

export const metadata = {
  title: "ScremSanta — anonim hədiyyə mübadiləsi",
  description: "Tələbələr üçün anonim Yeni il hədiyyə püşkatması.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
