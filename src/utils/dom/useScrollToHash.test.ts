import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useScrollToHash } from "./useScrollToHash";

const addSection = (id: string): HTMLElement => {
  const section = document.createElement("h2");

  section.id = id;
  section.scrollIntoView = vi.fn();
  document.body.append(section);

  return section;
};

describe("useScrollToHash()", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/privacy");
  });

  afterEach(() => {
    document.body.replaceChildren();
  });

  describe("given an address whose hash names an element", () => {
    it("scrolls that element into view once", () => {
      const section = addSection("uzywane-pliki-cookies");

      window.history.replaceState(null, "", "/privacy#uzywane-pliki-cookies");
      const { rerender } = renderHook(() => useScrollToHash());
      rerender();

      expect(section.scrollIntoView).toHaveBeenCalledTimes(1);
    });
  });

  describe("given an encoded hash", () => {
    it("decodes it before looking for the element", () => {
      const section = addSection("prawa-użytkownika");

      window.history.replaceState(
        null,
        "",
        `/privacy#${encodeURIComponent("prawa-użytkownika")}`,
      );
      renderHook(() => useScrollToHash());

      expect(section.scrollIntoView).toHaveBeenCalledTimes(1);
    });
  });

  describe("given no hash, or one that names nothing", () => {
    it.each([
      "/privacy",
      "/privacy#",
      "/privacy#nie-ma-takiej",
    ])("scrolls nothing at %s", (address) => {
      const section = addSection("cele");

      window.history.replaceState(null, "", address);
      renderHook(() => useScrollToHash());

      expect(section.scrollIntoView).not.toHaveBeenCalled();
    });
  });

  describe("given a hash that cannot be decoded", () => {
    it("scrolls nothing and does not throw", () => {
      const section = addSection("cele");

      window.history.replaceState(null, "", "/privacy#%E0%A4%A");

      expect(() => renderHook(() => useScrollToHash())).not.toThrow();
      expect(section.scrollIntoView).not.toHaveBeenCalled();
    });
  });
});
