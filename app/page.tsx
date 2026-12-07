"use client";

import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Internships from "@/components/Internships";
import Hackathons from "@/components/Hackathons";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="main-container">
        <About />
        <Skills />
        <Internships />
        <Hackathons />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
