import About from "./components/About";
import AppSection from "./components/AppSection";
import Collection from "./components/Collection";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Quality from "./components/Quality";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Collection />
      <Quality />
      <About />
      <AppSection />
    </>
  );
}
