import { IntroExperience } from "@/sections/IntroExperience";
import { About } from "@/sections/About";
import { WhyBegan } from "@/sections/WhyBegan";
import { Timeline } from "@/sections/Timeline";
import { Places } from "@/sections/Places";
import { Gallery } from "@/sections/Gallery";
import { GuruDarshan } from "@/sections/GuruDarshan";
import { Testimonials } from "@/sections/Testimonials";
import { Stats } from "@/sections/Stats";
import { Faq } from "@/sections/Faq";
import { Contact } from "@/sections/Contact";
import { Finale } from "@/sections/Finale";

/**
 * The pilgrimage, top to bottom. Each section is a step; the scroll is the walk.
 * Order maps to the emotional arc: dawn → awakening → journey → communion → dusk.
 */
export default function Home() {
  return (
    <>
      <IntroExperience />
      <About />
      <WhyBegan />
      <Timeline />
      <Places />
      <Gallery />
      <GuruDarshan />
      <Testimonials />
      <Stats />
      <Faq />
      <Contact />
      <Finale />
    </>
  );
}
