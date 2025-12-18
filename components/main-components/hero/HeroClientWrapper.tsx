"use client";

import { useRef } from "react";
import { useHeroAnimation } from "@/components/main-components/hero/useHeroAnimation";
import HeroStatic from "./HeroStatic";

export default function HeroClientWrapper() {
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Use the animation hook
  useHeroAnimation({
    heroRef,
    imageRef,
    titleRef,
    descRef,
    ctaRef,
    statsRef,
    overlayRef,
  });

  return (
    <HeroStatic
      refs={{
        heroRef,
        imageRef,
        titleRef,
        descRef,
        ctaRef,
        statsRef,
        overlayRef,
      }}
    />
  );
}
