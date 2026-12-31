import { afterEach, describe, expect, it, vi } from "vitest";

import {
  ADULT_AGE,
  DEMOGRAPHICS_AGE_RANGES,
  DEMOGRAPHICS_FIELD_IDS,
  DEMOGRAPHICS_MAX_AGE,
  DEMOGRAPHICS_VALUES,
  EMAIL_CONSENT_WORDING,
  EMAIL_MAX_LENGTH,
  MAX_CATEGORIES_RATIO,
  MIN_CATEGORIES_FOR_SELECT,
  RESULT_LINK_TIMEOUT_MS,
  SURVEY_ANSWER_KINDS,
  SURVEY_PHASES,
  SURVEY_SCALE_ANSWER_KINDS,
  SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE,
  SURVEY_SESSION_CONFIG,
  SURVEY_SESSION_STORAGE_KEY,
  SURVEY_SESSION_VERSION,
} from "./survey";

// The address of the endpoint is a value of the build, read when the module
// loads: the module is loaded again for the build a test stands in for.
const loadConstants = async (
  resultsEmailUrl?: string,
): Promise<typeof import("./survey")> => {
  vi.resetModules();
  vi.stubEnv("VITE_RESULTS_EMAIL_URL", resultsEmailUrl);

  return import("./survey");
};

describe("the constants of the survey session", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("SURVEY_PHASES", () => {
    it("holds the phases in their fixed order", () => {
      expect(SURVEY_PHASES).toEqual([
        "category-select",
        "questions",
        "checkpoints",
        "probe-offer",
        "probe",
        "demographics-check",
        "demographics",
        "email-capture",
        "results-calculation",
        "short-results",
      ]);
    });
  });

  describe("DEMOGRAPHICS_AGE_RANGES", () => {
    it("has the seven ranges with the codes 101 to 107, youngest first", () => {
      expect(
        DEMOGRAPHICS_AGE_RANGES.map(({ code, oldest }) => [code, oldest]),
      ).toEqual([
        ["101", 15],
        ["102", 17],
        ["103", 29],
        ["104", 39],
        ["105", 49],
        ["106", 59],
        ["107", Number.POSITIVE_INFINITY],
      ]);
    });

    it("has codes the API accepts and no exact age stored so far can be", () => {
      for (const { code } of DEMOGRAPHICS_AGE_RANGES) {
        expect(Number(code)).toBeGreaterThan(DEMOGRAPHICS_MAX_AGE);
        expect(Number(code)).toBeLessThanOrEqual(120);
      }
    });
  });

  describe("DEMOGRAPHICS_VALUES", () => {
    it("has the codes of the age ranges as its ages", () => {
      expect(DEMOGRAPHICS_VALUES.age).toEqual([
        "101",
        "102",
        "103",
        "104",
        "105",
        "106",
        "107",
      ]);
    });

    it("has the values the API accepts for the other fields, in the order shown", () => {
      expect(DEMOGRAPHICS_VALUES.gender).toEqual([
        "female",
        "male",
        "other",
        "prefer_not_to_share",
      ]);
      expect(DEMOGRAPHICS_VALUES.residenceAreaSize).toEqual([
        "village",
        "city_below_50k",
        "city_below_200k",
        "city_below_500k",
        "city_over_500k",
      ]);
      expect(DEMOGRAPHICS_VALUES.education).toEqual([
        "primary",
        "basic_vocational",
        "secondary",
        "higher",
      ]);
    });

    it("has a list for each of the four fields and for nothing else", () => {
      expect(Object.keys(DEMOGRAPHICS_VALUES)).toEqual([
        ...DEMOGRAPHICS_FIELD_IDS,
      ]);
      expect(DEMOGRAPHICS_FIELD_IDS).toEqual([
        "age",
        "gender",
        "residenceAreaSize",
        "education",
      ]);
    });
  });

  describe("the kinds of an answer", () => {
    // The languages the app is in: one compiled catalogue each, in
    // src/locales (`yarn i18n:compile`, which every test script runs first).
    const APP_LANGUAGES = Object.keys(
      import.meta.glob("../locales/*/messages.ts"),
    )
      .map((path) => path.split("/").at(-2) ?? "")
      .sort();

    it("draws the scale first, from full agreement to full disagreement", () => {
      expect(SURVEY_ANSWER_KINDS).toEqual([
        "strongly-agree",
        "agree",
        "disagree",
        "strongly-disagree",
        "custom",
      ]);
    });

    it("reads the Polish and the English wordings as steps of the scale", () => {
      expect([...SURVEY_SCALE_ANSWER_KINDS]).toEqual([
        ["zdecydowanie za", "strongly-agree"],
        ["częściowo za", "agree"],
        ["za", "agree"],
        ["raczej za", "agree"],
        ["częściowo przeciw", "disagree"],
        ["przeciw", "disagree"],
        ["raczej przeciw", "disagree"],
        ["zdecydowanie przeciw", "strongly-disagree"],
        ["zdecydowanie się zgadzam", "strongly-agree"],
        ["zdecydowanie zgadzam się", "strongly-agree"],
        ["raczej się zgadzam", "agree"],
        ["raczej zgadzam się", "agree"],
        ["zgadzam się", "agree"],
        ["nie zgadzam się", "disagree"],
        ["raczej się nie zgadzam", "disagree"],
        ["raczej nie zgadzam się", "disagree"],
        ["zdecydowanie się nie zgadzam", "strongly-disagree"],
        ["zdecydowanie nie zgadzam się", "strongly-disagree"],
        ["strongly agree", "strongly-agree"],
        ["agree", "agree"],
        ["disagree", "disagree"],
        ["strongly disagree", "strongly-disagree"],
      ]);
    });

    it("has a wording for each of the four steps in every language the app is in", () => {
      expect(APP_LANGUAGES).toContain("pl");

      for (const language of APP_LANGUAGES) {
        const kinds = SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE[language];

        expect(new Set(kinds?.values()), language).toEqual(
          new Set(["strongly-agree", "agree", "disagree", "strongly-disagree"]),
        );
      }
    });

    it("has no table for a language the app is not in", () => {
      expect(Object.keys(SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE).sort()).toEqual(
        APP_LANGUAGES,
      );
    });

    it("keeps every wording trimmed, in lower case and for one step only", () => {
      const wordings = Object.values(
        SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE,
      ).flatMap((kinds) => [...kinds.keys()]);

      expect(new Set(wordings).size).toBe(wordings.length);

      for (const wording of wordings) {
        expect(wording).toBe(wording.trim().toLowerCase());
      }
    });
  });

  describe("the settings of a session", () => {
    it("lets half of the visible categories be picked, in a quiz with at least two", () => {
      expect(MAX_CATEGORIES_RATIO).toBe(0.5);
      expect(MIN_CATEGORIES_FOR_SELECT).toBe(2);
    });

    it("draws the line of adulthood at 18", () => {
      expect(ADULT_AGE).toBe(18);
    });

    it("has the e-mail phase as its only switch", () => {
      expect(Object.keys(SURVEY_SESSION_CONFIG)).toEqual([
        "isEmailSendingSetUp",
      ]);
    });

    it("names the stored record and its version", () => {
      expect(SURVEY_SESSION_STORAGE_KEY).toBe("mypolitics:survey-session");
      expect(SURVEY_SESSION_VERSION).toBe(1);
    });
  });
  describe("the e-mail phase", () => {
    it.each([
      ["not set", undefined],
      ["empty", ""],
      ["only space", "   "],
      ["not a web address", "link.mypolitics.test/send"],
      ["an http address", "http://link.mypolitics.test/send"],
    ])("is off when VITE_RESULTS_EMAIL_URL is %s", async (_, value) => {
      const constants = await loadConstants(value);

      expect(constants.RESULT_LINK_URL).toBeUndefined();
      expect(constants.SURVEY_SESSION_CONFIG).toEqual({
        isEmailSendingSetUp: false,
      });
    });

    it.each([
      ["an https address", "https://link.mypolitics.test/send"],
      [
        "an https address with space around it",
        "  https://link.mypolitics.test/send\n",
      ],
    ])(
      "is on when VITE_RESULTS_EMAIL_URL is %s, and keeps the address trimmed",
      async (_, value) => {
        const constants = await loadConstants(value);

        expect(constants.RESULT_LINK_URL).toBe(
          "https://link.mypolitics.test/send",
        );
        expect(constants.SURVEY_SESSION_CONFIG).toEqual({
          isEmailSendingSetUp: true,
        });
      },
    );

    it("gives the request for the link ten seconds", () => {
      expect(RESULT_LINK_TIMEOUT_MS).toBe(10_000);
    });

    it("names the consent text and limits an address to 254 characters", () => {
      expect(EMAIL_CONSENT_WORDING).toBe("marketing-v1");
      expect(EMAIL_MAX_LENGTH).toBe(254);
    });
  });
});
