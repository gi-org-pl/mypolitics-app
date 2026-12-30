import { useEffect, useEffectEvent } from "react";

// Calls `onLeave` when the page may be about to end: when it is reloaded,
// closed or left, and when it is hidden, after which a phone may close it
// without another event. Safari on a phone has no `beforeunload`, so
// `pagehide` counts too; one way out may call it more than once.
export const useBeforePageLeave = (onLeave: () => void): void => {
  const leave = useEffectEvent(onLeave);

  useEffect(() => {
    const onUnload = () => leave();
    const onVisibility = () => {
      if (document.visibilityState === "hidden") leave();
    };

    globalThis.addEventListener("beforeunload", onUnload);
    globalThis.addEventListener("pagehide", onUnload);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      globalThis.removeEventListener("beforeunload", onUnload);
      globalThis.removeEventListener("pagehide", onUnload);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
};
