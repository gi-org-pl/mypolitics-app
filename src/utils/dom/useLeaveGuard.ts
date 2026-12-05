import { useEffect } from "react";

// While `isActive`, leaving or reloading the page asks first.
export const useLeaveGuard = (isActive: boolean): void => {
  useEffect(() => {
    if (!isActive) {
      return undefined;
    }

    const ask = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };

    globalThis.addEventListener("beforeunload", ask);

    return () => globalThis.removeEventListener("beforeunload", ask);
  }, [isActive]);
};
