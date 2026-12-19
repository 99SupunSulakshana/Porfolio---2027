import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About, Certifications, Experience, Metrics, Skills } from "@/components/Sections";
import { Projects } from "@/components/Projects";
import { Contact, Footer } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-[#06140c]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Metrics />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
