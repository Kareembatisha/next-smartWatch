import { Suspense } from "react";
import SmartWatchUsecaseClientWrapper from "./SmartWatchUsecaseClientWrapper";
import SmartWatchUsecaseStatic from "./SmartWatchUsecaseStatic";

// Helper function to create null refs with proper typing
function createNullRefs() {
  return {
    containerRef: {
      current: null,
    } as unknown as React.RefObject<HTMLDivElement>,
    headerRef: { current: null } as unknown as React.RefObject<HTMLDivElement>,
    ctaRef: { current: null } as unknown as React.RefObject<HTMLDivElement>,
    sectionRefs: [] as React.RefObject<HTMLDivElement>[],
  };
}

export default function SmartWatchUsecase() {
  return (
    <Suspense fallback={<SmartWatchUsecaseStatic refs={createNullRefs()} />}>
      <SmartWatchUsecaseClientWrapper />
    </Suspense>
  );
}
