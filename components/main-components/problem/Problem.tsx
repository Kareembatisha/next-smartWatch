import { Suspense } from "react";
import ProblemClientWrapper from "./ProblemClientWrapper";
import ProblemStatic from "./ProblemStatic";

// Helper function to create null refs with proper typing
function createNullRefs() {
  return {
    sectionRef: { current: null } as React.RefObject<HTMLDivElement | null>,
    titleRef: { current: null } as React.RefObject<HTMLHeadingElement | null>,
    featureCardsRef: { current: [] } as React.RefObject<
      (HTMLDivElement | null)[]
    >,
    watchRef: { current: null } as React.RefObject<HTMLDivElement | null>,
    featureIconsRef: { current: [] } as React.RefObject<
      (HTMLDivElement | null)[]
    >,
    highlightTextRef: {
      current: null,
    } as React.RefObject<HTMLDivElement | null>,
    floatingElementsRef: { current: [] } as React.RefObject<
      (HTMLDivElement | null)[]
    >,
  };
}

export default function Problem() {
  return (
    <Suspense
      fallback={<ProblemStatic refs={createNullRefs()} features={[]} />}
    >
      <ProblemClientWrapper />
    </Suspense>
  );
}
