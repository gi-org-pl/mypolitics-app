import { afterEach, describe, expect, it } from "vitest";

import { GTM_BLOCKLIST, GTM_SCRIPT_ID } from "@/constants/analytics";

import { startAnalytics } from "./startAnalytics";

const toCommands = () =>
  (window.dataLayer ?? []).map((entry) =>
    Object.prototype.toString.call(entry) === "[object Arguments]"
      ? Array.from(entry as ArrayLike<unknown>)
      : entry,
  );

const ANALYTICS_ONLY = { analytics: true, ads: false };

describe("startAnalytics()", () => {
  afterEach(() => {
    delete window.dataLayer;
    document.getElementById(GTM_SCRIPT_ID)?.remove();
  });

  describe("given consent on a page without Google Tag Manager", () => {
    it("denies everything, grants analytics storage alone and keeps out other companies' tags, before GTM starts", () => {
      startAnalytics("GTM-TEST1", ANALYTICS_ONLY);

      expect(toCommands()).toEqual([
        [
          "consent",
          "default",
          {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
          },
        ],
        [
          "consent",
          "update",
          {
            analytics_storage: "granted",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied",
          },
        ],
        [
          "set",
          {
            page_location: `${window.location.origin}${window.location.pathname}`,
            page_referrer: "",
          },
        ],
        { "gtm.blocklist": GTM_BLOCKLIST },
        { "gtm.start": expect.any(Number), event: "gtm.js" },
      ]);
    });

    it("loads the container once, asynchronously", () => {
      startAnalytics("GTM-TEST1", ANALYTICS_ONLY);

      const script = document.getElementById(GTM_SCRIPT_ID);

      expect(script).toHaveAttribute(
        "src",
        "https://www.googletagmanager.com/gtm.js?id=GTM-TEST1",
      );
      expect((script as HTMLScriptElement).async).toBe(true);
    });
  });

  describe("given the page of a result", () => {
    it("sets the address without the identifier before GTM starts", () => {
      window.history.replaceState(null, "", "/results/3f0c2a52?compare=1");

      startAnalytics("GTM-TEST1", ANALYTICS_ONLY);

      expect(toCommands()[2]).toEqual([
        "set",
        {
          page_location: `${window.location.origin}/results/:resultId`,
          page_referrer: "",
        },
      ]);
      window.history.replaceState(null, "", "/");
    });
  });

  describe("given consent given again on the same page", () => {
    it("grants analytics storage again without a second GTM", () => {
      startAnalytics("GTM-TEST1", ANALYTICS_ONLY);
      startAnalytics("GTM-TEST1", ANALYTICS_ONLY);

      expect(document.querySelectorAll(`#${GTM_SCRIPT_ID}`)).toHaveLength(1);
      expect(toCommands().at(-1)).toEqual([
        "consent",
        "update",
        {
          analytics_storage: "granted",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        },
      ]);
    });
  });
});
