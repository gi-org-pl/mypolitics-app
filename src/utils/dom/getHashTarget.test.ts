import { afterEach, describe, expect, it } from "vitest";

import { getHashTarget } from "./getHashTarget";

const addSection = (id: string): HTMLElement => {
  const section = document.createElement("h2");

  section.id = id;
  document.body.append(section);

  return section;
};

describe("getHashTarget()", () => {
  afterEach(() => {
    document.body.replaceChildren();
    window.history.replaceState(null, "", "/");
  });

  describe("given a hash that names an element", () => {
    it("returns that element", () => {
      const section = addSection("cele");

      window.history.replaceState(null, "", "/privacy#cele");

      expect(getHashTarget()).toBe(section);
    });

    it("decodes the hash first", () => {
      const section = addSection("prawa-użytkownika");

      window.history.replaceState(
        null,
        "",
        `/privacy#${encodeURIComponent("prawa-użytkownika")}`,
      );

      expect(getHashTarget()).toBe(section);
    });
  });

  describe("given no hash, an empty one or one that names nothing", () => {
    it.each(["/privacy", "/privacy#", "/privacy#nie-ma"])(
      "returns nothing at %s",
      (address) => {
        addSection("cele");
        window.history.replaceState(null, "", address);

        expect(getHashTarget()).toBeNull();
      },
    );
  });

  describe("given a hash that cannot be decoded", () => {
    it("returns nothing", () => {
      window.history.replaceState(null, "", "/privacy#%E0%A4%A");

      expect(getHashTarget()).toBeNull();
    });
  });
});
