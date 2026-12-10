import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useScrollToHash } from "./useScrollToHash";

const addSection = (id: string): HTMLElement => {
  const section = document.createElement("h2");

  section.id = id;
  section.scrollIntoView = vi.fn();
  document.body.append(section);

  return section;
};

// jsdom loads no fonts and has no `document.fonts`: a test that needs it
// stands one in, whose fonts arrive when the test says so.
const standInFonts = () => {
  let arrive = () => {};
  const ready = new Promise<void>((resolve) => {
    arrive = resolve;
  });

  Object.defineProperty(document, "fonts", {
    value: { ready },
    configurable: true,
  });

  return { arrive: () => act(async () => arrive()) };
};

describe("useScrollToHash()", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/privacy");
  });

  afterEach(() => {
    document.body.replaceChildren();
    Reflect.deleteProperty(document, "fonts");
  });

  describe("given an address whose hash names an element", () => {
    it("scrolls that element into view once, also when rendered again", () => {
      const section = addSection("uzywane-pliki-cookies");

      window.history.replaceState(null, "", "/privacy#uzywane-pliki-cookies");
      const { rerender } = renderHook(() => useScrollToHash());
      rerender();

      expect(section.scrollIntoView).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the web fonts arrive after the first scroll", () => {
    it("scrolls the element into view again", async () => {
      const fonts = standInFonts();
      const section = addSection("cele");

      window.history.replaceState(null, "", "/privacy#cele");
      renderHook(() => useScrollToHash());
      await fonts.arrive();

      expect(section.scrollIntoView).toHaveBeenCalledTimes(2);
    });

    it("leaves the page alone when the person went to another anchor meanwhile", async () => {
      const fonts = standInFonts();
      const first = addSection("cele");
      const second = addSection("prawa");

      window.history.replaceState(null, "", "/privacy#cele");
      renderHook(() => useScrollToHash());
      window.history.replaceState(null, "", "/privacy#prawa");
      await fonts.arrive();

      expect(first.scrollIntoView).toHaveBeenCalledTimes(1);
      expect(second.scrollIntoView).not.toHaveBeenCalled();
    });

    it("leaves the page alone once the component is gone", async () => {
      const fonts = standInFonts();
      const section = addSection("cele");

      window.history.replaceState(null, "", "/privacy#cele");
      const { unmount } = renderHook(() => useScrollToHash());
      unmount();
      await fonts.arrive();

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
    it.each(["/privacy", "/privacy#", "/privacy#nie-ma-takiej"])(
      "scrolls nothing at %s",
      (address) => {
        const section = addSection("cele");

        window.history.replaceState(null, "", address);
        renderHook(() => useScrollToHash());

        expect(section.scrollIntoView).not.toHaveBeenCalled();
      },
    );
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
