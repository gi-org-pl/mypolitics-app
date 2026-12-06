import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  document.addEventListener("visibilitychange", onChange);

  return () => document.removeEventListener("visibilitychange", onChange);
};

const isVisible = () => document.visibilityState !== "hidden";

// Whether the tab of the page is shown, kept up to date while the person
// switches tabs or hides the window. On the server and in the prerender it
// is not, so nothing starts there.
export const useIsPageVisible = (): boolean =>
  useSyncExternalStore(subscribe, isVisible, () => false);
