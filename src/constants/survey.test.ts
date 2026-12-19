import { afterEach, describe, expect, it, vi } from "vitest";

import {
  ADULT_AGE,
  DEMOGRAPHICS_FIELD_IDS,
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

// The slugs of the mocked quizzes are a value of the build as well.
const loadSlugs = async (
  quizMocks?: string,
): Promise<typeof import("./survey")> => {
  vi.resetModules();
  vi.stubEnv("VITE_QUIZ_MOCKS", quizMocks);

  return import("./survey");
};

const API_QUIZ_PROJECT_IDS = {
  mypolitics: "5ab50822-e95e-4c7c-a1d6-14aceb68f108",
  prezydencki2025: "69ef6c38-7292-4096-a9ef-a58e682dbfde",
};

describe("QUIZ_PROJECT_IDS", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("holds the quizzes of the API and every mocked one in a build with VITE_QUIZ_MOCKS=true", async () => {
    const { QUIZ_PROJECT_IDS, MOCKED_QUIZ_PROJECT_IDS } =
      await loadSlugs("true");

    expect(QUIZ_PROJECT_IDS).toEqual({
      ...API_QUIZ_PROJECT_IDS,
      ...MOCKED_QUIZ_PROJECT_IDS,
    });
  });

  it.each([
    ["unset", undefined],
    ["empty", ""],
    ["anything but true", "1"],
  ])(
    "holds the quizzes of the API only when VITE_QUIZ_MOCKS is %s",
    async (_, value) => {
      const { QUIZ_PROJECT_IDS, MOCKED_QUIZ_PROJECT_IDS } =
        await loadSlugs(value);

      expect(QUIZ_PROJECT_IDS).toEqual(API_QUIZ_PROJECT_IDS);
      expect(
        Object.keys(MOCKED_QUIZ_PROJECT_IDS).filter(
          (slug) => slug in QUIZ_PROJECT_IDS,
        ),
      ).toEqual([]);
      expect(QUIZ_PROJECT_IDS).not.toHaveProperty("wyborczy-2023");
      expect(QUIZ_PROJECT_IDS).not.toHaveProperty("warszawski-radar-wyborczy");
    },
  );

  it("mocks the four electoral, the four worldview and the four social quizzes, each by the slug of the home page or its own, and the quizzes of the educational section", async () => {
    const { MOCKED_QUIZ_PROJECT_IDS } = await loadSlugs("true");

    expect(Object.keys(MOCKED_QUIZ_PROJECT_IDS)).toEqual([
      "wyborczy-2023",
      "warszawski-radar-wyborczy",
      "eurowyborczy-2024",
      "polityka-usa",
      "2137values",
      "600-pytan",
      "polskie-lata-90",
      "kraje-starozytne",
      "preferencje-muzyczne",
      "test-meskosci",
      "filozoficzny",
      "orientacja-seksualna",
      "europe",
      "local-government",
      "history",
      "civil-defence-in-a-crisis",
      "witkacy-uncovered",
      "small-gesture-big-change",
      "world-leaders",
      "do-you-know-poland",
      "us-states",
      "youth-councillor-in-practice",
    ]);
  });
});

describe("the constants of the survey session", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("SURVEY_PHASES", () => {
    it("holds the seven phases in their fixed order", () => {
      expect(SURVEY_PHASES).toEqual([
        "category-select",
        "questions",
        "checkpoints",
        "demographics",
        "email-capture",
        "results-calculation",
        "short-results",
      ]);
    });
  });

  describe("DEMOGRAPHICS_VALUES", () => {
    it("has one age per year from 13 to 99, youngest first", () => {
      const { age } = DEMOGRAPHICS_VALUES;

      expect(age).toHaveLength(87);
      expect(age[0]).toBe("13");
      expect(age[1]).toBe("14");
      expect(age.at(-1)).toBe("99");
      expect(age.map(Number)).toEqual(
        Array.from({ length: 87 }, (_, index) => 13 + index),
      );
    });

    it("has no value for an age under 18 as a band", () => {
      expect(DEMOGRAPHICS_VALUES.age).not.toContain("0");
      expect(DEMOGRAPHICS_VALUES.age).not.toContain("12");
      expect(DEMOGRAPHICS_VALUES.age).not.toContain("100");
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
        ["częściowo przeciw", "disagree"],
        ["przeciw", "disagree"],
        ["zdecydowanie przeciw", "strongly-disagree"],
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
