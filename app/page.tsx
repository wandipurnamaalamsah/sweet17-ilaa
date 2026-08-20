import Hero from "@/components/Hero";
import BalloonPopGame from "@/components/BalloonPopGame";
import CakeCandles from "@/components/CakeCandles";
import FactsGrid from "@/components/FactsGrid";
import Gallery from "@/components/Gallery";
import SpinWheel from "@/components/SpinWheel";
import WishWall from "@/components/WishWall";
import LoveLetter from "@/components/LoveLetter";
import SeventeenMessage from "@/components/SeventeenMessage";
import SeventeenWishes from "@/components/SeventeenWishes";
import LittleThings from "@/components/LittleThings";
import Closing from "@/components/Closing";
import Reasons17 from "@/components/Reasons17";
import ForgetMeNot from "@/components/ForgetMeNot";
import FutureSeventeen from "@/components/FutureSeventeen";

export default function Home() {
  return (
    <main>
      <Hero />
      <CakeCandles />
      <BalloonPopGame />
      <Gallery />
      <FactsGrid />
      <SeventeenMessage />
      <LoveLetter />
      <Reasons17 />
      <ForgetMeNot />
      <LittleThings />
      <SeventeenWishes />
      <FutureSeventeen />
      <SpinWheel />
      <WishWall />
      <Closing />
    </main>
  );
}
