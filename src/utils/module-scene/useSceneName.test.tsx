import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useSceneName } from "./useSceneName";

const getName = (name: string) =>
  renderHookWithI18n(() => useSceneName({ name })).result.current;

describe("useSceneName", () => {
  describe("given a name with line breaks", () => {
    it("is on one line", () => {
      expect(getName(" Zielony\npostępowiec ")).toBe("Zielony postępowiec");
    });
  });

  describe("given an empty name", () => {
    it("is a neutral word", () => {
      expect(getName(" ")).toBe("Wynik");
    });
  });
});
