import { DEFAULT_LANGUAGE } from "./src/constants/common";
import { REDUCED_MOTION_QUERY } from "./src/utils/motion/prefersReducedMotion";
import "@testing-library/jest-dom";
import { i18n } from "@lingui/core";
import { afterEach } from "vitest";

i18n.load(DEFAULT_LANGUAGE, {});
i18n.activate(DEFAULT_LANGUAGE);

// jsdom always answers that no one asked for less motion. The tests ask for it,
// so a change shows at once; a test of the movement stubs `matchMedia` itself.
if (typeof window !== "undefined") {
  const { matchMedia } = window;

  window.matchMedia = (query) => {
    const list = matchMedia.call(window, query);

    if (query === REDUCED_MOTION_QUERY) {
      Object.defineProperty(list, "matches", { value: true });
    }

    return list;
  };
}

// The progress of a quiz is kept in the storage of the browser, which outlives
// a test: every test starts with none.
afterEach(() => {
  try {
    globalThis.localStorage?.clear();
  } catch {
    // A test that made the storage refuse leaves nothing to clear.
  }
});
