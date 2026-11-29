import './App.css'

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import AOS from "aos"
import "aos/dist/aos.css";
import { useEffect } from 'react';

const App = () => {

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    AOS.init({
      duration: isMobile ? 550 : 750,
      easing: "ease-out-cubic",
      offset: isMobile ? 30 : 100,
      once: true,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
    // Recalculate positions once images have loaded
    const refresh = () => AOS.refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);
  return (
    <main className="font-jetbrains-mono bg-[#282c33]">
      <Navbar />
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </main>
  );
};

export default App;
