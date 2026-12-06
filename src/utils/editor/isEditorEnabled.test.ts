import { afterEach, describe, expect, it, vi } from "vitest";

import { isEditorEnabled } from "./isEditorEnabled";

describe("isEditorEnabled", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("given a build with VITE_EDITOR=true", () => {
    it("has the editor", () => {
      vi.stubEnv("VITE_EDITOR", "true");

      expect(isEditorEnabled()).toBe(true);
    });
  });

  describe.each([
    ["no flag", undefined],
    ["the flag false", "false"],
    ["another value", "1"],
  ])("given a build with %s", (_, value) => {
    it("has no editor", () => {
      vi.stubEnv("VITE_EDITOR", value);

      expect(isEditorEnabled()).toBe(false);
    });
  });
});
