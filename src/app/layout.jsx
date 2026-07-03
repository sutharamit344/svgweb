import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "../components/layout/header/Header";
import Footer from "../components/layout/footer/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "Shree Vishwakarma Granite | Premium Natural Stone Solutions",
  description: "Sourcing and crafting premium granite slabs, custom kitchen countertops, flooring, staircases, and temples with precision and trust in Ahmedabad, India.",
  keywords: ["granite", "natural stone", "marble", "countertops", "kitchen countertops", "flooring", "staircases", "temple flooring", "ahmedabad", "india"],
  icons: {
    icon: "/vite.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${outfit.className} antialiased bg-gray-950 text-white`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
