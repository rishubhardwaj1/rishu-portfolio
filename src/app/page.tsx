import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import CaseStudy from "@/components/sections/CaseStudy";
import Timeline from "@/components/sections/Timeline";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";

/**
 * Single-page portfolio. Section order mirrors the nav in
 * constants/navigation.ts — reorder here and in NAV_ITEMS together.
 * Every section owns its own copy (src/content) and layout; this
 * file only composes them.
 *
 * Order: Hero → About → Experience → Skills → Projects →
 * Case Study → Timeline → Resume CTA → Contact.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <CaseStudy />
      <Timeline />
      <Resume />
      <Contact />
    </>
  );
}
