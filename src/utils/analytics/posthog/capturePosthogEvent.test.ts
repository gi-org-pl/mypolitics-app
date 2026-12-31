import { gunzipSync } from "node:zlib";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { saveConsent } from "@/utils/vitest/consent/saveConsent";

import { capturePosthogEvent } from "./capturePosthogEvent";
import { stopPosthog } from "./stopPosthog";

// The library itself runs here; only the network is taken away from it, before
// it is loaded, because it keeps the `fetch` it finds then.
const { requests } = vi.hoisted(() => {
  const requests: { url: string; body: unknown }[] = [];

  window.fetch = async (url, options) => {
    requests.push({ url: String(url), body: options?.body });
    return new Response("{}");
  };
  window.navigator.sendBeacon = (url, body) => {
    requests.push({ url: String(url), body });
    return true;
  };

  return { requests };
});

const KEY = "phc_Test1";
const RESULT_ID = "6f1c2f0e-0000-4000-8000-00000000abcd";

// Everything that may be in an event. A new name here is a new thing sent
// about a person: the privacy policy has to say so first.
const ALLOWED = [
  "$browser",
  "$browser_version",
  "$device_type",
  "$lib",
  "$lib_version",
  "$os",
  "$os_version",
  "$process_person_profile",
  "$session_id",
  "channel",
  "distinct_id",
  "method",
  "page_location",
  "percent",
  "quiz",
  "token",
];

interface SentBody {
  batch: { event: string; properties: Record<string, unknown> }[];
}

// The bodies of the requests that left, unpacked.
const getSent = (): Promise<SentBody[]> =>
  Promise.all(
    requests.map(async ({ body }) => {
      const packed = await new Response(body as BodyInit).arrayBuffer();

      return JSON.parse(gunzipSync(packed).toString());
    }),
  );

const getStoredKeys = () =>
  [...Object.keys(localStorage), ...Object.keys(sessionStorage)].filter((key) =>
    key.includes("ph_"),
  );

describe("capturePosthogEvent()", () => {
  beforeEach(() => {
    requests.length = 0;
    window.history.replaceState(null, "", `/results/${RESULT_ID}?compare=x`);
    document.title = "Wynik - Lewica";
  });

  afterEach(() => {
    stopPosthog();
    localStorage.clear();
    sessionStorage.clear();
  });

  describe("given the consent", () => {
    it("sends the event to the European Union with allowed properties only", async () => {
      saveConsent("posthog");
      capturePosthogEvent(KEY, "results_view", {
        page_location: window.location.href,
        email: "a@example.com",
        answer: "agree",
      } as object);

      const [body] = await getSent();
      const [event] = body?.batch ?? [];

      expect(requests.map(({ url }) => url)).toEqual([
        "https://eu.i.posthog.com/e/",
      ]);
      expect(body).toEqual({
        api_key: KEY,
        batch: [
          {
            event: "results_view",
            uuid: expect.any(String),
            timestamp: expect.any(String),
            properties: expect.objectContaining({
              page_location: `${window.location.origin}/results/:resultId`,
              distinct_id: expect.any(String),
              $process_person_profile: false,
            }),
          },
        ],
        sent_at: expect.any(String),
      });
      expect(
        Object.keys(event?.properties ?? {}).filter(
          (key) => !ALLOWED.includes(key),
        ),
      ).toEqual([]);
      expect(JSON.stringify(body)).not.toMatch(
        new RegExp(`${RESULT_ID}|compare|Lewica|example\\.com|agree`),
      );
    });

    it("keeps no cookie", () => {
      saveConsent("posthog");
      capturePosthogEvent(KEY, "results_view", {});

      expect(document.cookie).not.toContain("ph_");
      expect(getStoredKeys()).not.toEqual([]);
    });
  });

  describe("given no consent", () => {
    it("sends and keeps nothing", async () => {
      saveConsent("ga4");
      capturePosthogEvent(KEY, "results_view", {});

      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(requests).toEqual([]);
      expect(getStoredKeys()).toEqual([]);
    });
  });

  describe("when the consent is withdrawn", () => {
    it("sends nothing more, not even on leaving, and removes what it kept", async () => {
      saveConsent("posthog");
      capturePosthogEvent(KEY, "results_view", {});

      saveConsent();
      stopPosthog();
      window.dispatchEvent(new Event("pagehide"));
      window.dispatchEvent(new Event("beforeunload"));
      capturePosthogEvent(KEY, "results_view", {});

      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(requests).toHaveLength(1);
      expect(getStoredKeys()).toEqual([]);
    });

    it("knows the browser no more when it is allowed again", async () => {
      saveConsent("posthog");
      capturePosthogEvent(KEY, "results_view", {});
      saveConsent();
      stopPosthog();
      saveConsent("posthog");
      capturePosthogEvent(KEY, "results_view", {});

      const [before, after] = (await getSent()).map(
        ({ batch }) => batch[0]?.properties.distinct_id,
      );

      expect(after).toBeTruthy();
      expect(after).not.toBe(before);
    });
  });
});
