import type { CaptureResult } from "posthog-js/dist/module.slim.no-external";
import { describe, expect, it } from "vitest";

import { EDU_DOWNLOADS } from "@/constants/edu";
import { POSTHOG_FILES } from "@/constants/posthog";

import { toAllowedEvent } from "./toAllowedEvent";

const ID = "019b7000-1111-7222-8333-444455556666";

const createEvent = (
  event: string,
  properties: Record<string, unknown> = {},
): CaptureResult => ({
  uuid: ID,
  event,
  properties: { distinct_id: ID, ...properties },
});

const read = (properties: Record<string, unknown>) =>
  toAllowedEvent(createEvent("quiz_view", properties))?.properties;

describe("toAllowedEvent()", () => {
  describe("given an event of the app", () => {
    it("keeps what the app and the library may send", () => {
      const allowed = {
        token: "phc_Test1",
        $process_person_profile: false,
        $lib: "web",
        $lib_version: "1.467.13",
        $browser: "Chrome",
        $browser_version: 140,
        $os: "Windows",
        $os_version: "11",
        $device_type: "Desktop",
        distinct_id: ID,
        $session_id: ID,
        page_location: "https://mypolitics.pl/quizzes/woda",
        quiz: "woda",
        method: "google",
        percent: 50,
        last_percent: 0,
        channel: "link",
        setting: "checkpoints",
        value: "off",
        way: "new-version",
        choice: "declined",
        filter: "query",
        file: "worksheet-eu",
        tab: "results",
        place: "account",
        action: "account-save",
        reason: "not-ready",
      };

      expect(read(allowed)).toEqual(allowed);
    });

    it("knows every material a person can download", () => {
      for (const { id } of EDU_DOWNLOADS) expect(POSTHOG_FILES).toContain(id);
    });

    it("masks the address of a result, and drops its query", () => {
      expect(
        read({
          page_location: `https://mypolitics.pl/results/${ID}?compare=${ID}`,
        })?.page_location,
      ).toBe("https://mypolitics.pl/results/:resultId");
    });
  });

  describe("given a property that must stay in the browser", () => {
    it.each([
      "$current_url",
      "$pathname",
      "$host",
      "$referrer",
      "$referring_domain",
      "$session_entry_url",
      "$session_entry_referrer",
      "$initial_current_url",
      "title",
      "$title",
      "$raw_user_agent",
      "$device_id",
      "$user_id",
      "$set",
      "$set_once",
      "utm_source",
      "resultId",
      "sessionId",
      "userId",
      "email",
      "answer",
      "axis",
      "gender",
      "question",
      "query",
      "fileName",
      "draftId",
      "surveyId",
    ])("drops %s", (key) => {
      expect(read({ [key]: "x" })).toEqual({ distinct_id: ID });
    });

    it("drops the properties of the person beside the event", () => {
      expect(
        toAllowedEvent({
          ...createEvent("quiz_view"),
          $set: { email: "a@example.com" },
          $set_once: { $initial_current_url: "x" },
        }),
      ).toEqual({
        uuid: ID,
        event: "quiz_view",
        properties: { distinct_id: ID },
        timestamp: undefined,
      });
    });
  });

  describe("given an allowed property with something else in it", () => {
    it.each([
      ["quiz", "a@example.com"],
      ["quiz", "Czy woda jest dobrem publicznym?"],
      ["method", "a@example.com"],
      ["percent", 42],
      ["channel", "https://mypolitics.pl/results/1"],
      ["setting", "age"],
      ["value", "male"],
      ["way", "a@example.com"],
      ["choice", "q1"],
      ["filter", "aborcja"],
      ["file", "Mój quiz.json"],
      ["tab", ID],
      ["place", "Gdańsk"],
      ["action", "x"],
      ["reason", "Tytuł jest za długi."],
      ["reason", "suspended"],
      ["reason", "mfa-enabled"],
      ["page_location", "a@example.com"],
      ["$session_id", "a@example.com"],
      ["$os", { name: "Windows" }],
    ])("drops %s with %j", (key, value) => {
      expect(read({ [key]: value })).toEqual({ distinct_id: ID });
    });
  });

  describe("given an event the app does not send, or a known person", () => {
    it.each([
      "$pageview",
      "$pageleave",
      "$autocapture",
      "$snapshot",
      "$identify",
      "$opt_in",
      "$web_vitals",
      "$exception",
    ])("drops %s whole", (event) => {
      expect(toAllowedEvent(createEvent(event))).toBeNull();
    });

    it.each(["a@example.com", undefined])(
      "drops an event of %j whole",
      (distinct_id) => {
        expect(
          toAllowedEvent(createEvent("quiz_view", { distinct_id })),
        ).toBeNull();
      },
    );
  });
});
