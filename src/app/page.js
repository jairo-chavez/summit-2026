import Hero from "../components/Hero";
import Sponsors from "../components/Sponsors";
import VideoCarrusel from "../components/VideoCarrusel"
import Faq from "../components/Faq"
import Stats from "../components/Stats";

export default function Home() {
  return (
    <main>
      <Hero />
      <VideoCarrusel />
      <Sponsors />
      <Stats />
      <Faq />
    </main>
  );
}