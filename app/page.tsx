import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import ImageGallery from "@/components/ImageGallery";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Services />
       <ImageGallery/>
      <Stats />
      
    </>
  );
}
