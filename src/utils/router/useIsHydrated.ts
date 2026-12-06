import { useSyncExternalStore } from "react";

const subscribe = () => () => undefined;

// Whether the app renders past the prerendered HTML. It is false while the
// page is prerendered and while the browser hydrates that HTML, and true from
// the render that follows, as on a page opened inside the app. What the HTML
// cannot know - the query of the address it is served for - waits for it, so
// that hydration meets the HTML it was built from.
export const useIsHydrated = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
