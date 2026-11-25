import { Header } from "@/components/Header";
import { Booking } from "@/components/sections/Booking";
import { Fleet } from "@/components/sections/Fleet";
import { Footer } from "@/components/sections/Footer";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import { Visit } from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Fleet />
        <Process />
        <Gallery />
        <Reviews />
        <Visit />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
