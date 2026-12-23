import { doNothing } from "@/utils/function/doNothing";
import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";

import { reloadOnStaleChunk } from "./reloadOnStaleChunk";

// The manifest React Router puts on the page; its `version` names the build
// the page belongs to.
interface ManifestWindow {
  __reactRouterManifest?: { version?: string };
}

// Vite announces a chunk of a lazy import that fails to load with a
// `vite:preloadError` event on the window. Each one reloads the page into the
// live build, once per build (`reloadOnStaleChunk`); the import still fails as
// before, so the page shows what it shows for a failure until the reload.
// Offline there is no live build to reload into, only the browser's own error
// page, so the page stays with that failure. A route's own module is not
// covered here: React Router reloads the page itself when one fails to load.
// Outside a browser it does nothing. Returns the way to stop listening.
export const listenForStaleChunks = (): (() => void) => {
  if (typeof window === "undefined") return doNothing;

  const onPreloadError = () => {
    if (!navigator.onLine) return;

    reloadOnStaleChunk(
      (window as ManifestWindow).__reactRouterManifest?.version,
      getSafeSessionStorage(),
      () => location.reload(),
    );
  };

  window.addEventListener("vite:preloadError", onPreloadError);

  return () => window.removeEventListener("vite:preloadError", onPreloadError);
};
