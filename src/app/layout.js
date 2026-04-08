import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const geist = Geist({ subsets: ["latin"] });

export const metadata = {
  title: "Startup Summit",
  description: "El summit de startups más importante de Huánuco",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={geist.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}