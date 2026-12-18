import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Mission } from "@/components/sections/Mission";
import { Causes } from "@/components/sections/Causes";
import { Story } from "@/components/sections/Story";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Donate } from "@/components/sections/Donate";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Mission />
        <Causes />
        <Story />
        <Gallery />
        <Testimonials />
        <Donate />
      </main>
      <Footer />
    </>
  );
}
