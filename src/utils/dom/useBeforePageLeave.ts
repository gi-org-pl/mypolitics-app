import { useEffect, useEffectEvent } from "react";

// Calls `onLeave` when the page is about to be reloaded, closed or left, and
// when it is hidden. A write to IndexedDB started in `beforeunload` still
// ends; one started in `pagehide` does not. A phone may close a hidden page
// without another event, so being hidden counts too.
export const useBeforePageLeave = (onLeave: () => void): void => {
  const leave = useEffectEvent(onLeave);

  useEffect(() => {
    const onUnload = () => leave();
    const onVisibility = () => {
      if (document.visibilityState === "hidden") leave();
    };

    globalThis.addEventListener("beforeunload", onUnload);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      globalThis.removeEventListener("beforeunload", onUnload);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
};
