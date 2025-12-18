import { Suspense } from "react";
import dynamic from "next/dynamic";
import HeroStatic from "./HeroStatic";

// Lazy load the client wrapper to reduce initial bundle
const HeroClientWrapper = dynamic(() => import("./HeroClientWrapper"), {
  ssr: false,
  loading: () => <HeroStatic refs={createNullRefs()} />
});

function createNullRefs() {
  return {
    heroRef: { current: null } as unknown as React.RefObject<HTMLDivElement>,
    imageRef: { current: null } as unknown as React.RefObject<HTMLImageElement>,
    titleRef: { current: null } as unknown as React.RefObject<HTMLHeadingElement>,
    descRef: { current: null } as unknown as React.RefObject<HTMLParagraphElement>,
    ctaRef: { current: null } as unknown as React.RefObject<HTMLButtonElement>,
    statsRef: { current: null } as unknown as React.RefObject<HTMLDivElement>,
    overlayRef: { current: null } as unknown as React.RefObject<HTMLDivElement>,
  };
}

export default function Hero() {
  return (
    <Suspense fallback={<HeroStatic refs={createNullRefs()} />}>
      <HeroClientWrapper />
    </Suspense>
  );
}