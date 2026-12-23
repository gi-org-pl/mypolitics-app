import { Suspense } from "react";

import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { useDebugMode } from "@/utils/debug/useDebugMode";

import { LazyDebugBadge } from "./DebugMode.constants";

// The badge of the debug mode on every page, while the mode is on. While it is
// off nothing is rendered, and nothing of the badge is loaded.
export const DebugMode = () => {
  const { isActive, turnOff } = useDebugMode();

  if (!isActive) return null;

  return (
    <ErrorBoundary>
      <Suspense fallback={null}>
        <LazyDebugBadge onTurnOff={turnOff} />
      </Suspense>
    </ErrorBoundary>
  );
};
