import Navbar    from "./components/Navbar";
import Hero      from "./components/Hero";
import Skills    from "./components/Skills";
import Projects  from "./components/Projects";
import Awards    from "./components/Awards";
import Education from "./components/Education";
import Contact   from "./components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Awards />
        <Education />
        <Contact />
      </main>
      <footer className="py-6 px-16 border-t border-[#e8e0d4] text-center font-mono text-xs text-[#8a7d74] tracking-wide">
        © 2025 Abdy Mohameden &nbsp;·&nbsp; Développeur Web &amp; Multimédia &nbsp;·&nbsp; SUPNUM, Nouakchott
      </footer>
    </>
  );
}
