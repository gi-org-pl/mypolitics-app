import { afterEach, describe, expect, it } from "vitest";

import { setAnalyticsDisabled } from "./setAnalyticsDisabled";

const addScript = (src: string) => {
  const script = document.createElement("script");

  script.type = "text/plain";
  script.src = src;
  document.head.append(script);
};

const readSwitch = (id: string) =>
  (window as unknown as Record<string, unknown>)[`ga-disable-${id}`];

describe("setAnalyticsDisabled()", () => {
  afterEach(() => {
    document.head.replaceChildren();
    for (const key of ["ga-disable-G-TEST1", "ga-disable-G-TEST2"]) {
      Reflect.deleteProperty(window, key);
    }
    Reflect.deleteProperty(window, "google_tag_manager");
    delete window.dataLayer;
  });

  describe("given Google tags on the page", () => {
    it("switches each of them off, and on again", () => {
      addScript("https://www.googletagmanager.com/gtm.js?id=GTM-TEST1");
      addScript("https://www.googletagmanager.com/gtag/js?id=G-TEST1&cx=c");
      addScript("https://www.googletagmanager.com/gtag/js?cx=c&id=G-TEST2");

      setAnalyticsDisabled(true);

      expect(readSwitch("G-TEST1")).toBe(true);
      expect(readSwitch("G-TEST2")).toBe(true);

      setAnalyticsDisabled(false);

      expect(readSwitch("G-TEST1")).toBe(false);
      expect(readSwitch("G-TEST2")).toBe(false);
    });
  });

  describe("given Google Tag Manager that has not run yet", () => {
    const command = ["consent", "update", {}];
    const start = { "gtm.start": 1, event: "gtm.js" };
    const view = { event: "virtual_page_view", page_location: "/" };

    it("drops the events waiting for it, and keeps what sets it up", () => {
      window.dataLayer = [command, start, view, { event: "quiz_view" }];

      setAnalyticsDisabled(true);

      expect(window.dataLayer).toEqual([command, start]);
    });

    it("keeps the events while analytics is allowed", () => {
      window.dataLayer = [start, view];

      setAnalyticsDisabled(false);

      expect(window.dataLayer).toEqual([start, view]);
    });
  });

  describe("given Google Tag Manager that runs", () => {
    it("leaves its queue as it is", () => {
      const queue = [{ event: "quiz_view" }];

      Object.assign(window, { google_tag_manager: {} });
      window.dataLayer = queue;

      setAnalyticsDisabled(true);

      expect(window.dataLayer).toBe(queue);
      expect(queue).toHaveLength(1);
    });
  });

  describe("given a page where analytics never started", () => {
    it("starts no queue", () => {
      setAnalyticsDisabled(true);

      expect(window.dataLayer).toBeUndefined();
    });
  });
});
