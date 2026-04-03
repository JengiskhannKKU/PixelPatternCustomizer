import type { Metadata } from "next";
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Pixel Pattern Customizer — ผ้าไทยร่วมสมัย",
  description: "Mix & Match ลายผ้าไทยจากหลายชุมชน ปรับสี Export ออกแบบ",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>
        <Navbar />
        <main style={{ minHeight: 'calc(100vh - 64px)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
