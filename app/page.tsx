"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

import Hero from "@/components/main-components/hero/Hero";
import Problem from "@/components/main-components/problem/Problem";
import Usecase from "@/components/main-components/useCase/SmartWatchUsecase";
import Contact from "@/components/main-components/contact/contact";

gsap.registerPlugin(ScrollTrigger);

export default function Page() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // HERO IMAGE
      gsap.from("[data-hero-image]", {
        scale: 0.7,
        opacity: 0,
        rotate: -10,
        duration: 1.4,
        ease: "power4.out",
      });

      // HERO TEXT
      gsap.from("[data-hero-text]", {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: "power3.out",
        delay: 0.4,
      });

      // SCROLL ANIMATION (example for future sections)
      gsap.from("[data-section]", {
        y: 80,
        opacity: 0,
        scrollTrigger: {
          trigger: "[data-section]",
          start: "top 85%",
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef}>
      <Hero />
      <Problem />
      <Usecase />
      <Contact />
    </main>
  );
}
