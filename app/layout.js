import { Inter, Cinzel, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageScrollWrapper from "@/components/pageScrollWrapper";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Amber Journal — Wildlife, Web Development & Education",
  description:
    "A journal of long-form writing on wildlife, web development, and education.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cinzel.variable} ${cormorant.variable}`}>
        <PageScrollWrapper>
          <Navbar />
          {children}
          <Footer />
        </PageScrollWrapper>
      </body>
    </html>
  );
}
