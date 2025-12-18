"use client";

import { useRef } from "react";
import { useSmartWatchUsecaseAnimation } from "./useSmartWatchUsecaseAnimation";
import SmartWatchUsecaseStatic from "./SmartWatchUsecaseStatic";

export default function SmartWatchUsecaseClientWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const sectionRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  useSmartWatchUsecaseAnimation({
    containerRef,
    headerRef,
    ctaRef,
    sectionRefs,
  });

  return (
    <SmartWatchUsecaseStatic
      refs={{
        containerRef,
        headerRef,
        ctaRef,
        sectionRefs,
      }}
    />
  );
}
