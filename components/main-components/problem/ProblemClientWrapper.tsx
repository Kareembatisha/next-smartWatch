"use client";

import { useRef } from "react";
import { useProblemAnimation } from "@/components/main-components/problem/useProblemAnimation";
import ProblemStatic from "./ProblemStatic";
import { features } from "./problemData";

export default function ProblemClientWrapper() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const featureCardsRef = useRef<(HTMLDivElement | null)[]>(
    [] as (HTMLDivElement | null)[]
  );
  const watchRef = useRef<HTMLDivElement>(null);
  const featureIconsRef = useRef<(HTMLDivElement | null)[]>(
    [] as (HTMLDivElement | null)[]
  );
  const highlightTextRef = useRef<HTMLDivElement>(null);
  const floatingElementsRef = useRef<(HTMLDivElement | null)[]>(
    [] as (HTMLDivElement | null)[]
  );

  // Use the animation hook
  useProblemAnimation({
    sectionRef,
    titleRef,
    featureCardsRef,
    watchRef,
    featureIconsRef,
    highlightTextRef,
    floatingElementsRef,
  });

  return (
    <ProblemStatic
      refs={{
        sectionRef,
        titleRef,
        featureCardsRef,
        watchRef,
        featureIconsRef,
        highlightTextRef,
        floatingElementsRef,
      }}
      features={features}
    />
  );
}
