import type { Metadata } from "next";
import { Fredoka, Quicksand } from "next/font/google";
import "./globals.css";
import ConfettiCanvas from "@/components/ConfettiCanvas";
import AmbientDecor from "@/components/AmbientDecor";
import SakuraFall from "@/components/SakuraFall";
import NavDots from "@/components/NavDots";
import Preloader from "@/components/Preloader";
import ReadyGate from "@/components/ReadyGate";
import CursorSparkle from "@/components/CursorSparkle";
import MusicPlayer from "@/components/MusicPlayer";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  title: "Happy Sweet 17th, Ilaa! 🎂",
  description: "Sebuah kejutan kecil untuk merayakan 17 tahun Ilaa — penuh cerita, doa, musik, dan kenangan manis.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${fredoka.variable} ${quicksand.variable} font-body`}>
        <Preloader />
        <ReadyGate />
        <ConfettiCanvas />
        <AmbientDecor />
        <SakuraFall />
        <CursorSparkle />
        <NavDots />
        <MusicPlayer />
        {children}
      </body>
    </html>
  );
}
