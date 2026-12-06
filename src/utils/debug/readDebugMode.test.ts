import { describe, expect, it } from "vitest";

import { DEBUG_ON, DEBUG_STORAGE_KEY } from "@/constants/debug";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";

import { readDebugMode } from "./readDebugMode";

const createStorage = (isOn: boolean) => {
  const storage = createMemoryStorage();

  if (isOn) storage.setItem(DEBUG_STORAGE_KEY, DEBUG_ON);

  return storage;
};

describe("readDebugMode()", () => {
  describe("given the parameter in the address", () => {
    it.each([
      "?debug",
      "?debug=",
      "?debug=1",
      "?debug=true",
      "?a=b&debug=yes",
    ])("is on for %s, whatever the tab holds", (search) => {
      expect(readDebugMode(search, createStorage(false))).toBe(true);
    });

    it.each([
      "?debug=0",
      "?debug=false",
      "?debug=off",
      "?debug=OFF",
      "?debug= 0 ",
    ])("is off for %s, whatever the tab holds", (search) => {
      expect(readDebugMode(search, createStorage(true))).toBe(false);
    });
  });

  describe("given no parameter", () => {
    it("is on when the tab remembers the mode", () => {
      expect(readDebugMode("?other=1", createStorage(true))).toBe(true);
    });

    it("is off when the tab does not", () => {
      expect(readDebugMode("", createStorage(false))).toBe(false);
    });

    it("is off when there is no storage", () => {
      expect(readDebugMode("")).toBe(false);
    });
  });
});
