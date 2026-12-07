import { vi } from "vitest";

// Gives the document of a test the browser's `startViewTransition`, which
// jsdom does not have, as a spy that runs the update at once: React Router
// then follows a link or a navigation with `viewTransition` through it, as
// it does in a browser that has view transitions. `restore` takes it away.
export const stubViewTransitions = () => {
  const start = vi.fn((update?: ViewTransitionUpdateCallback) => {
    const done = Promise.resolve(update?.()).then(() => undefined);

    return {
      updateCallbackDone: done,
      ready: done,
      finished: done,
      skipTransition: vi.fn(),
    };
  });

  Object.defineProperty(document, "startViewTransition", {
    value: start,
    configurable: true,
    writable: true,
  });

  return {
    start,
    restore: () => {
      Reflect.deleteProperty(document, "startViewTransition");
    },
  };
};
