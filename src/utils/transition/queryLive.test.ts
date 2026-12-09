import { describe, expect, it } from "vitest";

import { queryLive } from "./queryLive";

describe("queryLive()", () => {
  describe("given a match in content that is leaving and one that is live", () => {
    it("is the live one", () => {
      const root = document.createElement("div");

      root.innerHTML =
        '<div inert><button id="old" data-group-id="a"></button></div><button id="new" data-group-id="a"></button>';

      expect(queryLive(root, '[data-group-id="a"]')?.id).toBe("new");
    });
  });

  describe("given only content that is leaving, or no root", () => {
    it("is nothing", () => {
      const root = document.createElement("div");

      root.innerHTML = '<div inert><button data-group-id="a"></button></div>';

      expect(queryLive(root, "button")).toBeNull();
      expect(queryLive(null, "button")).toBeNull();
    });
  });
});
