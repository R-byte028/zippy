import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Tokenomics from "@/components/Tokenomics";
import Roadmap from "@/components/Roadmap";
import HowToBuy from "@/components/HowToBuy";
import ChartClimb from "@/components/ChartClimb";
import CommunityHub from "@/components/CommunityHub";
import MemeWall from "@/components/MemeWall";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Marquee />
      <About />
      <Tokenomics />
      <Roadmap />
      <HowToBuy />
      <ChartClimb />
      <CommunityHub />
      <MemeWall />
      <Faq />
      <Footer />
    </main>
  );
}
