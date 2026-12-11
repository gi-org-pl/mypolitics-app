import { DEFAULT_LANGUAGE } from "./src/constants/common";
import "@testing-library/jest-dom";
import { i18n } from "@lingui/core";
import { afterEach } from "vitest";

i18n.load(DEFAULT_LANGUAGE, {});
i18n.activate(DEFAULT_LANGUAGE);

// The progress of a quiz is kept in the storage of the browser, which outlives
// a test: every test starts with none.
afterEach(() => {
  try {
    globalThis.localStorage?.clear();
  } catch {
    // A test that made the storage refuse leaves nothing to clear.
  }
});
