"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Hero from "@/components/Hero";
import Summary from "@/components/Summary";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";
import Dock from "@/components/Dock";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [showImage, setShowImage] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 300);
    const imageTimer = setTimeout(() => setShowImage(true), 800);

    const handleScroll = () => {
      // Background blur logic
      if (window.scrollY > window.innerHeight * 0.5) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section tracking
      const sections = ["hero", "summary", "experience", "skills", "education", "footer"];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
      clearTimeout(imageTimer);
    };
  }, []);

  const [isNavigating, setIsNavigating] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      setIsNavigating(true);
      setTimeout(() => {
        element.scrollIntoView({ behavior: "instant", block: "start" });
        setTimeout(() => setIsNavigating(false), 50);
      }, 200);
    }
  };

  return (
    <main className="min-h-screen bg-transparent text-foreground selection:bg-accent/30 selection:text-black relative">
      {/* Initial Black Overlay */}
      <div className={`fixed inset-0 z-[100] bg-black transition-opacity duration-1000 ease-out pointer-events-none ${isLoading ? "opacity-100" : "opacity-0"}`} />

      {/* Fixed Download CV Button */}
      <a
        href="/cv.pdf"
        download
        className="group fixed top-8 right-8 z-50 bg-accent hover:bg-white text-black font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(255,170,0,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] text-sm overflow-hidden "
      >
        <span className="flex flex-col items-center h-5 overflow-hidden">
          {/* Icon - starts above, moves to center on hover */}
          <svg
            className="w-5 h-5 transform -translate-y-10 group-hover:translate-y-0 transition-transform duration-500 ease-out"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          {/* Text - starts at center, moves down on hover */}
          <span className="transform group-hover:translate-y-10 transition-transform duration-500 ease-out -mt-5">
            Download CV
          </span>
        </span>
      </a>

      {/* Fixed Image Layer */}
      <div className={`fixed inset-0 z-[-1] w-full h-full overflow-hidden pointer-events-none transition-all duration-700 ease-in-out ${isScrolled ? "blur-[8px] scale-102 brightness-75" : "blur-0 scale-100 brightness-100"} ${showImage ? "opacity-100" : "opacity-0"}`}>
        <div className="absolute inset-0 w-full h-full">
          <div className="relative w-full h-full [mask-image:linear-gradient(to_left,black_60%,transparent_100%)]">
            <Image
              src="/bg-me.png"
              alt="Background"
              fill
              className="object-cover object-right-top opacity-100 mix-blend-screen scale-110 translate-x-20 -translate-y-10"
              priority
              quality={100}
            />
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className={`relative z-10 w-full min-h-screen transition-all duration-200 ease-in-out ${isScrolled ? "bg-black/20" : "bg-transparent"} ${isNavigating ? "opacity-0" : "opacity-100"}`}>

        <div id="hero">
          <Hero />
        </div>

        <div className="container mx-auto px-6">
          <div className="lg:max-w-[55%] space-y-12 pb-24">
            <div id="summary">
              <Summary />
            </div>
            <div id="experience">
              <Experience />
            </div>
            <div id="skills">
              <Skills />
            </div>
            <div id="footer">
              <Footer />
            </div>
          </div>
        </div>
      </div>

      <Dock activeView={activeSection} onViewChange={scrollToSection} />
    </main>
  );
}
