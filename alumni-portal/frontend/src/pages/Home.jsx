import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import { StatsBar, SpotlightAndNews, EventsAndBuzz, Footer } from "../components/HomeSection";
import Achievements from "../components/Achievements";


export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <StatsBar />
      <SpotlightAndNews />
      <EventsAndBuzz />
      <Achievements />
      <Footer />
    </div>
  );
}