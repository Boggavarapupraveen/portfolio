import Navbar from "@/app/components/Navbar";
import Hero from "@/app/sections/hero";
import Skills from "@/app/sections/Skills";
import Projects from "@/app/sections/projects";
import Education from "@/app/sections/education";
import Contact from "@/app/sections/contact";

export default function Home() {
  return (
    <>
    <Navbar /> 
    <div className="flex flex-col gap-30">
    <Hero />
    <Education />
    <Skills />
    <Projects />
    <Contact />
    </div>
    </>
  );
}