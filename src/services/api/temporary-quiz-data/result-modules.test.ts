import { describe, expect, it } from "vitest";
import { QUIZ_COMPARE_LABELS } from "@/constants/result-modules";
import {
  RESULT_MODULE_KEYS,
  RESULT_MODULE_TYPES,
  RESULT_MODULE_VALUE_DEFINITIONS,
} from "@/constants/results";
import { quizBundleSchema } from "@/services/api/schemas/quizBundle";
import { toMockedQuiz } from "@/services/api/utils/mock/toMockedQuiz";
import { getOwnResultModules } from "@/services/api/utils/result-module/getOwnResultModules";
import { readResultModules } from "@/services/api/utils/result-module/readResultModules";
import { readSurveyResultModules } from "@/services/api/utils/result-module/readSurveyResultModules";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import type { OwnResultModule, ResultModuleKey } from "@/types/results";
import { type Survey, SurveyLoadStatus } from "@/types/survey";
import { resolveResult } from "@/utils/result-modules/resolveResult";
import { getModuleValues } from "@/utils/result-modules/values/getModuleValues";
import { getDoneQuestions } from "@/utils/running-state/progress/getDoneQuestions";
import { getRunningScores } from "@/utils/running-state/scores/getRunningScores";
import { TEMPORARY_RESULT_MODULE_LISTS } from "./index";
import { TEMPORARY_MOCKED_QUIZZES } from "./mocked-quizzes";
import {
  IDENTITY_SLUG,
  LIVE_QUIZ_IDS,
  MOCKED_QUIZ_IDS,
  OWN_RECORD_IDS,
  PRESIDENTIAL_SLUG,
} from "./result-modules.fixtures";
import { OWN_LIST_RESULTS } from "./result-modules-resolved.fixtures";

// The slugs of the quizzes the mock serves, in the order of the lists.
const MOCKED_SLUGS = [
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
] as const;

const SURVEYS = [
  ["the identity quiz", IDENTITY_SLUG],
  ["the presidential quiz", PRESIDENTIAL_SLUG],
  ...MOCKED_SLUGS.map((slug) => [`the mocked quiz ${slug}`, slug] as const),
] as const;

// The identifiers of every quiz with a list: the live ones as the API sends
// them, the mocked ones as their bundles hold them.
const QUIZ_IDS = { ...LIVE_QUIZ_IDS, ...MOCKED_QUIZ_IDS };

// What a record held as fields of its own before everything about a module
// became a pair of a key and a value.
const FIELDS_BEFORE = [
  "title",
  "description",
  "params",
  "labels",
  "colors",
  "selection",
  "groupBy",
  "marker",
  "visibleRows",
];

// The slug of the list each quiz of the resolved results is read with.
const SLUG_BY_NAME: Record<string, string> = {
  "the identity quiz": IDENTITY_SLUG,
  "the presidential quiz": PRESIDENTIAL_SLUG,
};

// What the API accepts on a record (`POST /v1/survey/{id}/result-sections`):
// a lower-case UUID v4 for every identifier, and a colour as #RRGGBB - the
// app's own colour check takes more.
const UUID_V4_PATTERN =
  /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/;
const API_COLOR_PATTERN = /^#[\da-f]{6}$/i;

// Every way a record of a list differs from what the API accepts: a key its
// type does not have, a key in the list its kind does not belong to, a value
// its key does not allow, an identifier that is not a lower-case UUID v4, a
// text without Polish. Empty for a record the API takes as it is.
const findApiProblems = (record: OwnResultModule): string[] => {
  const problems: string[] = [];
  const keys: readonly ResultModuleKey[] = RESULT_MODULE_KEYS[record.type];
  const isKey = (key: string): key is ResultModuleKey =>
    (keys as readonly string[]).includes(key);

  for (const id of [
    record.id,
    ...(record.orientationIds ?? []),
    ...(record.axisIds ?? []),
  ]) {
    if (!UUID_V4_PATTERN.test(id)) problems.push(`id ${id}`);
  }

  for (const { key, value } of record.config ?? []) {
    if (!isKey(key)) {
      problems.push(`config ${key}: not a key of ${record.type}`);
      continue;
    }

    const definition = RESULT_MODULE_VALUE_DEFINITIONS[key];

    if (definition.kind === "localizedText") {
      problems.push(`config ${key}: a text`);
    } else if (definition.kind === "choice") {
      if (!(definition.choices as readonly string[]).includes(String(value))) {
        problems.push(`config ${key}: ${value}`);
      }
    } else if (definition.kind === "number") {
      const isOff = "off" in definition && value === definition.off?.word;
      const isInRange =
        Number.isSafeInteger(value) &&
        Number(value) >= definition.min &&
        Number(value) <= definition.max;

      if (!isOff && !isInRange) problems.push(`config ${key}: ${value}`);
    } else if (
      definition.kind === "color" &&
      !API_COLOR_PATTERN.test(String(value))
    ) {
      problems.push(`config ${key}: ${value}`);
    }
  }

  for (const { key, value } of record.copies ?? []) {
    if (!isKey(key)) {
      problems.push(`copies ${key}: not a key of ${record.type}`);
    } else if (RESULT_MODULE_VALUE_DEFINITIONS[key].kind !== "localizedText") {
      problems.push(`copies ${key}: not a text`);
    }

    if (!value.pl?.trim()) problems.push(`copies ${key}: no Polish`);
  }

  return problems;
};

// The keys that are settings: the ones the old result pages had in code.
const SETTINGS = ["selection", "groupBy", "marker", "visibleRows", "lowMatch"];

// Every setting and every text of a record of a list, settings first.
const toPairs = ({ config = [], copies = [] }: OwnResultModule) => [
  ...config,
  ...copies,
];

// What a record of a list holds under a key.
const findValue = (record: OwnResultModule, key: string) =>
  toPairs(record).find((pair) => pair.key === key)?.value;

// The same value with every orientation written as its identifier, and every
// field that has no value left out: the form the values resolved before this
// change are kept in.
const withOrientationIds = (resolved: unknown): unknown =>
  JSON.parse(
    JSON.stringify(resolved, (key, value) =>
      key === "orientation" ? value.id : value,
    ),
  );

describe("TEMPORARY_RESULT_MODULE_LISTS", () => {
  it("keeps a list for the identity quiz and the presidential quiz, and for no other", () => {
    expect(Object.keys(TEMPORARY_RESULT_MODULE_LISTS)).toEqual([
      IDENTITY_SLUG,
      PRESIDENTIAL_SLUG,
      ...MOCKED_SLUGS,
    ]);
  });

  // The back-end will send a UUID for a record, so the lists hold one too:
  // the same ones the product's copy of the lists holds.
  it("gives every record a UUID, and each list the records it is written to have, in order", () => {
    const ids = Object.values(TEMPORARY_RESULT_MODULE_LISTS).map((records) =>
      records.map(({ id }) => id),
    );

    for (const id of ids.flat()) {
      expect(id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      );
    }

    expect(new Set(ids.flat()).size).toBe(ids.flat().length);
    expect(ids.slice(0, 2)).toEqual([
      [
        OWN_RECORD_IDS.identityHeader,
        OWN_RECORD_IDS.identityIdeologies,
        OWN_RECORD_IDS.identityArchetype,
        OWN_RECORD_IDS.identityCompass,
        OWN_RECORD_IDS.identityParties,
      ],
      [
        OWN_RECORD_IDS.presidentialHeader,
        OWN_RECORD_IDS.presidentialCandidates,
        OWN_RECORD_IDS.presidentialIdentity,
        OWN_RECORD_IDS.presidentialCategories,
      ],
    ]);
  });

  it("names the records for the tests by the identifiers the product's copy of the lists holds", () => {
    expect(OWN_RECORD_IDS).toEqual({
      identityHeader: "e7a3dbe2-b263-444a-b686-f7c801c17879",
      identityArchetype: "b9f37f04-1b35-4423-ba31-90d523a09664",
      identityIdeologies: "34247794-ee0f-451b-9e48-b8685067c8de",
      identityCompass: "9ada868c-90a5-42e1-a12a-b1f4ecd3150b",
      identityParties: "2c5ba77b-959e-421a-8079-edf2d948a01c",
      presidentialHeader: "1046adae-2298-4fa2-a20c-023b67fc1e23",
      presidentialCandidates: "26585cf4-cfb5-4755-b6f6-f997764b60c5",
      presidentialIdentity: "a9fabbef-3b68-4121-ac03-174016fd849a",
      presidentialCategories: "31a5619f-c941-4802-ac9b-4a477f5a2a90",
    });
  });

  describe("given the list of the identity quiz", () => {
    it("is the header, then per column the modules of the old identity result", () => {
      expect(
        TEMPORARY_RESULT_MODULE_LISTS[IDENTITY_SLUG].map((record) => [
          record.type,
          record.column,
          findValue(record, "title"),
        ]),
      ).toEqual([
        ["header", undefined, undefined],
        ["multi_axis", "start", { pl: "Ideologie", en: "Ideologies" }],
        ["archetype", "end", { pl: "Tożsamość", en: "Identity" }],
        ["nolan_chart", "end", undefined],
        ["horizontal_bar", "end", { pl: "Partie", en: "Parties" }],
      ]);
    });

    // The old page drew the axes first, then the identity, the compass and
    // the parties: that is the order on a narrow screen, and on a wide one
    // the axes fill the first column and the other three the second.
    it("is written in the order it is drawn in, which is the order of the old page", () => {
      const positions = TEMPORARY_RESULT_MODULE_LISTS[IDENTITY_SLUG].map(
        ({ position }) => position,
      );

      expect(positions).toEqual([...positions].sort((a, b) => a - b));
    });

    it("names the closest identity below a partial match as well, in the header with a notice and on the identity card", () => {
      const [header, , archetype] =
        TEMPORARY_RESULT_MODULE_LISTS[IDENTITY_SLUG];

      expect(findValue(header, "lowMatch")).toBe("named");
      expect(findValue(header, "label.lowMatch")).toEqual({
        pl: "Twoje poglądy nie są wystarczająco podobne do żadnej tożsamości (mniej niż 50% pewności).",
        en: "Your views are not similar enough to any identity (less than 50% confidence).",
      });
      expect(findValue(archetype, "lowMatch")).toBe("named");
    });

    it("says that there is no closest party when no party is linked to a leader", () => {
      const parties = TEMPORARY_RESULT_MODULE_LISTS[IDENTITY_SLUG].at(-1);

      expect(parties && findValue(parties, "label.empty")).toEqual({
        pl: "Brak najbliższej partii",
        en: "No closest party",
      });
    });

    it("explains the axes and the parties as the old page did", () => {
      const [, axes, , , parties] =
        TEMPORARY_RESULT_MODULE_LISTS[IDENTITY_SLUG];

      expect(findValue(axes, "description")).toMatchObject({
        pl: expect.stringMatching(/^Oś określa bliskość do ideologii\. /),
      });
      expect(findValue(parties, "description")).toMatchObject({
        pl: expect.stringMatching(
          /^Te partie zazwyczaj wybierają osoby o poglądach podobnych do Twoich\. /,
        ),
      });
    });
  });

  describe("given the map of the identity quiz", () => {
    const [map] = TEMPORARY_RESULT_MODULE_LISTS[IDENTITY_SLUG].filter(
      ({ type }) => type === "nolan_chart",
    );

    it.each([
      ["bottomLeft", "Lewicowy", "Left-wing"],
      ["topRight", "Prawicowy", "Right-wing"],
      ["topLeft", "Mieszany", "Mixed"],
      ["bottomRight", "Mieszany", "Mixed"],
    ])(
      "names the %s corner, the same at both levels and in both languages",
      (corner, pl, en) => {
        expect(findValue(map, `label.${corner}Moderate`)).toEqual({ pl, en });
        expect(findValue(map, `label.${corner}Extreme`)).toEqual({ pl, en });
      },
    );

    it("names the middle, and gives no corner a shorter form or a colour", () => {
      expect(findValue(map, "label.centre")).toEqual({
        pl: "Centrowy",
        en: "Centrist",
      });
      expect(
        toPairs(map).filter(
          ({ key }) => key.endsWith("Short") || key.startsWith("color."),
        ),
      ).toEqual([]);
    });
  });

  describe("given the list of the presidential quiz", () => {
    it("is the header, then per column the modules of the old presidential result", () => {
      expect(
        TEMPORARY_RESULT_MODULE_LISTS[PRESIDENTIAL_SLUG].map((record) => [
          record.type,
          record.column,
          findValue(record, "title"),
        ]),
      ).toEqual([
        ["header", undefined, undefined],
        ["horizontal_bar", "start", { pl: "Kandydaci", en: "Candidates" }],
        ["archetype", "end", { pl: "Prezydent", en: "President" }],
        ["horizontal_bar", "end", { pl: "Kategorie", en: "Categories" }],
      ]);
    });

    it("names the link of the header in both languages", () => {
      const [header] = TEMPORARY_RESULT_MODULE_LISTS[PRESIDENTIAL_SLUG];

      expect(header.config).toBeUndefined();
      expect(header.copies).toEqual([
        { key: "label.link", value: { pl: "Program", en: "Programme" } },
      ]);
    });
  });

  // A list is written in pairs: everything about a module beyond what it is,
  // where it stands and what it points at is a key, and a key equal to its
  // default is left out.
  describe.each(SURVEYS)(
    "given the values of the list of %s",
    (_, surveyId) => {
      const records = readResultModules(getOwnResultModules(surveyId, "pl"), {
        orientationIds: new Set(QUIZ_IDS[surveyId].orientationIds),
        axisIds: new Set(QUIZ_IDS[surveyId].axisIds),
      });

      it("writes every record with lists of pairs, and none of what a record held as a field before", () => {
        for (const record of TEMPORARY_RESULT_MODULE_LISTS[surveyId]) {
          expect(Array.isArray(record.config ?? [])).toBe(true);
          expect(Array.isArray(record.copies ?? [])).toBe(true);
          expect(record).not.toHaveProperty("values");
          expect(
            Object.keys(record).filter((field) =>
              FIELDS_BEFORE.includes(field),
            ),
          ).toEqual([]);
        }
      });

      it("holds a key once in a record", () => {
        for (const record of TEMPORARY_RESULT_MODULE_LISTS[surveyId]) {
          const keys = toPairs(record).map(({ key }) => key);

          expect(new Set(keys).size).toBe(keys.length);
        }
      });

      it("sets only keys the type of the record reads", () => {
        for (const record of records) {
          expect(Object.keys(getModuleValues(record))).toEqual(
            expect.arrayContaining([
              ...Object.keys(record.config),
              ...Object.keys(record.copies),
            ]),
          );
        }
      });

      it("leaves out every key equal to its default: each one it sets is read as something else", () => {
        for (const record of records) {
          const set: Record<string, unknown> = getModuleValues(record);
          const defaults: Record<string, unknown> = getModuleValues({
            ...record,
            config: {},
            copies: {},
          });

          for (const key of [
            ...Object.keys(record.config),
            ...Object.keys(record.copies),
          ]) {
            expect([key, set[key]]).not.toEqual([key, defaults[key]]);
          }
        }
      });
    },
  );

  it("sets the settings the old result pages had in code, and no other", () => {
    expect(
      [IDENTITY_SLUG, PRESIDENTIAL_SLUG]
        .map((slug) => TEMPORARY_RESULT_MODULE_LISTS[slug])
        .flatMap((records) =>
          records.flatMap((record) =>
            toPairs(record)
              .filter(({ key }) => SETTINGS.includes(key))
              .map(({ key, value }) => [record.id, key, value]),
          ),
        ),
    ).toEqual([
      [OWN_RECORD_IDS.identityHeader, "lowMatch", "named"],
      [OWN_RECORD_IDS.identityIdeologies, "groupBy", "category"],
      [OWN_RECORD_IDS.identityArchetype, "lowMatch", "named"],
      [OWN_RECORD_IDS.identityParties, "selection", "linked_to_leader"],
      [OWN_RECORD_IDS.presidentialCandidates, "visibleRows", 13],
      [OWN_RECORD_IDS.presidentialCategories, "groupBy", "category"],
    ]);
  });

  // Nothing a taker sees depends on the shape a record is saved in: the lists
  // resolve to what is written out for them, value by value.
  describe.each(OWN_LIST_RESULTS)(
    "given the list of %s and a result of that quiz",
    (name, survey, result, expected) => {
      const resolved = resolveResult(survey, result);

      it("resolves the app's own list, with every record of it", () => {
        expect(survey.resultModules.map(({ id }) => id)).toEqual(
          TEMPORARY_RESULT_MODULE_LISTS[SLUG_BY_NAME[name]].map(({ id }) => id),
        );
      });

      it("gives the header and every module what the list is written to give them", () => {
        expect(withOrientationIds(resolved)).toEqual(expected);
      });
    },
  );

  // The lists match their quizzes: read against every orientation and every
  // axis the live quiz has, a list loses nothing.
  describe.each(SURVEYS)(
    "given the list of %s and the identifiers of that quiz",
    (_, surveyId) => {
      const records = TEMPORARY_RESULT_MODULE_LISTS[surveyId];
      const known = {
        orientationIds: new Set(QUIZ_IDS[surveyId].orientationIds),
        axisIds: new Set(QUIZ_IDS[surveyId].axisIds),
      };

      describe.each(["pl", "en"])("when it is read in %s", (language) => {
        const modules = readResultModules(
          getOwnResultModules(surveyId, language),
          known,
        );

        it("drops no record and keeps the order it is written in", () => {
          expect(modules.map(({ id }) => id)).toEqual(
            records.map(({ id }) => id),
          );
        });

        it("drops no orientation and no axis", () => {
          expect(
            modules.map(({ orientationIds, axisIds }) => ({
              orientationIds,
              axisIds,
            })),
          ).toEqual(
            records.map(({ orientationIds = [], axisIds = [] }) => ({
              orientationIds,
              axisIds,
            })),
          );
        });

        it("holds every setting by its key as it is, and every text by its key in that language", () => {
          expect(
            modules.map(({ config, copies }) => ({ config, copies })),
          ).toEqual(
            records.map(({ config = [], copies = [] }) => ({
              config: Object.fromEntries(
                config.map(({ key, value }) => [key, value]),
              ),
              copies: Object.fromEntries(
                copies.map(({ key, value }) => [key, value[language]]),
              ),
            })),
          );
        });
      });
    },
  );
});

describe("the lists as input of the API", () => {
  describe.each(Object.entries(TEMPORARY_RESULT_MODULE_LISTS))(
    "given the list of %s",
    (_, records) => {
      it("holds only records the API takes as they are", () => {
        expect(
          records.map((record) => [record.id, findApiProblems(record)]),
        ).toEqual(records.map(({ id }) => [id, []]));
      });

      it("holds only types the API knows, and each record identifier once", () => {
        for (const { type } of records) {
          expect(RESULT_MODULE_TYPES).toContain(type);
        }

        const ids = records.map(({ id }) => id);

        expect(new Set(ids).size).toBe(ids.length);
      });

      it("holds no name of the comparison: the app adds it, the API does not take it", () => {
        expect(
          records.flatMap(({ copies = [] }) =>
            copies.filter(({ key }) => key === "label.compare"),
          ),
        ).toEqual([]);
      });
    },
  );

  describe("given a record the API would not take", () => {
    it("names every problem", () => {
      expect(
        findApiProblems({
          id: "E7A3DBE2-B263-444A-B686-F7C801C17879",
          type: "nolan_chart",
          position: 0,
          axisIds: ["axis-1"],
          config: [
            { key: "color.topLeft", value: "oklch(70% 0.1 20)" },
            { key: "marker", value: 50 },
            { key: "description", value: "Opis" },
          ],
          copies: [
            { key: "label.compare", value: { pl: "Z kandydatem" } },
            { key: "title", value: { pl: "Kompas" } },
            { key: "label.centre", value: { pl: "", en: "Centre" } },
          ],
        }),
      ).toEqual([
        "id E7A3DBE2-B263-444A-B686-F7C801C17879",
        "id axis-1",
        "config color.topLeft: oklch(70% 0.1 20)",
        "config marker: not a key of nolan_chart",
        "config description: a text",
        "copies label.compare: not a key of nolan_chart",
        "copies title: not a key of nolan_chart",
        "copies label.centre: no Polish",
      ]);
    });

    it("names a choice, a number or a setting the API does not allow", () => {
      expect(
        findApiProblems({
          id: "e7a3dbe2-b263-444a-b686-f7c801c17879",
          type: "horizontal_bar",
          position: 0,
          config: [
            { key: "selection", value: "nobody" },
            { key: "visibleRows", value: 0 },
            { key: "groupBy", value: "category" },
          ],
          copies: [{ key: "selection", value: { pl: "Wszystkie" } }],
        }),
      ).toEqual([
        "config selection: nobody",
        "config visibleRows: 0",
        "copies selection: not a text",
      ]);
    });

    it("takes the word that switches a marker off", () => {
      expect(
        findApiProblems({
          id: "e7a3dbe2-b263-444a-b686-f7c801c17879",
          type: "multi_axis",
          position: 0,
          config: [{ key: "marker", value: "none" }],
        }),
      ).toEqual([]);
    });
  });
});

// The result the back-end counts for a taker who picks the first answer of
// every question.
const answerFirst = (survey: Survey) => {
  const answers = survey.questions.map(({ id, possibleAnswers }) => ({
    questionId: id,
    answerId: possibleAnswers[0].id,
  }));

  return {
    scores: getRunningScores(survey, getDoneQuestions(survey, answers), []),
    answers,
  };
};

describe("the lists of the mocked quizzes", () => {
  it.each([
    [
      "wyborczy-2023",
      [
        ["header", undefined, undefined, undefined],
        ["horizontal_bar", "start", "Komitety wyborcze", 6],
        ["horizontal_bar", "end", "Kategorie", undefined],
        ["double_axis", "start", undefined, undefined],
        ["nolan_chart", "start", undefined, undefined],
        ["horizontal_bar", "end", "Ideologie", 7],
      ],
    ],
    [
      "warszawski-radar-wyborczy",
      [
        ["header", undefined, undefined, undefined],
        ["horizontal_bar", "start", "Kandydaci", 5],
        ["horizontal_bar", "end", "Kategorie", undefined],
      ],
    ],
    [
      "eurowyborczy-2024",
      [
        ["header", undefined, undefined, undefined],
        ["horizontal_bar", "start", "Komitety wyborcze", 7],
        ["horizontal_bar", "start", "Ideologie", 5],
        ["horizontal_bar", "end", "Kategorie", undefined],
        ["double_axis", "end", undefined, undefined],
      ],
    ],
    [
      "polityka-usa",
      [
        ["header", undefined, undefined, undefined],
        ["horizontal_bar", "start", "Partie", undefined],
        ["archetype", "start", "Dominujący profil", undefined],
        ["multi_axis", "end", "Osie poglądów", undefined],
      ],
    ],
    [
      "2137values",
      [
        ["multi_axis", "start", "Osie poglądów", undefined],
        ["horizontal_bar", "end", "Dominujące wartości", 10],
      ],
    ],
    [
      "600-pytan",
      [
        ["header", undefined, undefined, undefined],
        ["multi_axis", "start", "Osie poglądów", undefined],
        ["horizontal_bar", "end", "Ideologie", 10],
        ["horizontal_bar", "end", "Partie", 5],
        ["traits", "start", "Cechy", undefined],
      ],
    ],
    [
      "polskie-lata-90",
      [
        ["header", undefined, undefined, undefined],
        ["multi_axis", "start", "Poglądy", undefined],
        ["horizontal_bar", "end", "Partie", 5],
        ["traits", "end", "Cechy", undefined],
      ],
    ],
    [
      "kraje-starozytne",
      [
        ["header", undefined, undefined, undefined],
        ["multi_axis", "start", "Poglądy", undefined],
        ["archetype", "end", "Państwo", undefined],
        ["horizontal_bar", "end", "Państwa", 4],
      ],
    ],
    [
      "preferencje-muzyczne",
      [
        ["header", undefined, undefined, undefined],
        ["multi_axis", "start", "Gust muzyczny", undefined],
        ["archetype", "end", "Twój typ słuchacza", undefined],
        ["traits", "end", "Cechy", undefined],
      ],
    ],
    [
      "test-meskosci",
      [
        ["header", undefined, undefined, undefined],
        ["multi_axis", "start", "Osie", undefined],
        ["archetype", "end", "Typy męskości", undefined],
        ["traits", "end", "Cechy", undefined],
      ],
    ],
    [
      "filozoficzny",
      [
        ["header", undefined, undefined, undefined],
        ["multi_axis", "start", "Osie filozoficzne", undefined],
        ["horizontal_bar", "end", "Nurty filozoficzne", 5],
      ],
    ],
    [
      "orientacja-seksualna",
      [
        ["header", undefined, undefined, undefined],
        ["multi_axis", "start", "Osie", undefined],
        ["horizontal_bar", "end", "Orientacja", 2],
        ["traits", "end", "Cechy", undefined],
      ],
    ],
  ])(
    "given the list of %s, is the header and the modules chosen for it, in order",
    (slug, modules) => {
      const records = TEMPORARY_RESULT_MODULE_LISTS[slug];

      expect(
        records.map((record) => [
          record.type,
          record.column,
          (findValue(record, "title") as { pl: string } | undefined)?.pl,
          findValue(record, "visibleRows"),
        ]),
      ).toEqual(modules);
      expect(records.map(({ position }) => position)).toEqual(
        records.map((_, index) => index),
      );
    },
  );

  it("names the closest profile of the quiz on politics in the United States below a partial match as well", () => {
    const [, , profiles] = TEMPORARY_RESULT_MODULE_LISTS["polityka-usa"];

    expect(findValue(profiles, "lowMatch")).toBe("named");
  });

  it.each([
    ["600-pytan", "żadnej ideologii"],
    ["kraje-starozytne", "żadnego z państw"],
    ["preferencje-muzyczne", "żadnego typu słuchacza"],
    ["test-meskosci", "żadnego typu"],
    ["filozoficzny", "Żaden nurt"],
    ["orientacja-seksualna", "żadnej orientacji"],
  ])(
    "names the closest orientation of %s below a partial match as well, with a notice",
    (slug, notice) => {
      const [header] = TEMPORARY_RESULT_MODULE_LISTS[slug];

      expect(header.type).toBe("header");
      expect(findValue(header, "lowMatch")).toBe("named");
      expect(findValue(header, "label.lowMatch")).toMatchObject({
        pl: expect.stringContaining(notice),
      });
    },
  );

  // The worldview quizzes, read against the orientations of their bundles: a
  // module names what the quiz has of one kind, all of it, in its order.
  describe("given the worldview quizzes and their bundles", () => {
    const loadOrientations = async (slug: string) =>
      quizBundleSchema.parse(await TEMPORARY_MOCKED_QUIZZES[slug].load()).survey
        .orientations;
    const findRecord = (slug: string, title: string) =>
      TEMPORARY_RESULT_MODULE_LISTS[slug].find(
        (record) =>
          (findValue(record, "title") as { pl: string } | undefined)?.pl ===
          title,
      );

    it("draws every axis of 2137values and ranks every value at their ends", async () => {
      const [axes, values] = TEMPORARY_RESULT_MODULE_LISTS["2137values"];

      expect(axes.axisIds).toEqual(MOCKED_QUIZ_IDS["2137values"].axisIds);
      expect(values.orientationIds).toEqual(
        (await loadOrientations("2137values")).map(({ id }) => id),
      );
    });

    it("compares a taker of the quiz of the 1990s with its twelve parties, and shows its five traits", async () => {
      const orientations = await loadOrientations("polskie-lata-90");
      const parties = orientations
        .filter(({ type }) => type === "PARTY")
        .map(({ id }) => id);
      const [header] = TEMPORARY_RESULT_MODULE_LISTS["polskie-lata-90"];

      expect(parties).toHaveLength(12);
      expect(header.orientationIds).toEqual(parties);
      expect(findRecord("polskie-lata-90", "Partie")?.orientationIds).toEqual(
        parties,
      );
      expect(findRecord("polskie-lata-90", "Cechy")?.orientationIds).toEqual([
        "604d2ef3-4e81-4ee0-8006-50772e000000",
        "604d3ba8-4cb5-45b0-8006-8e4139000000",
        "604d54ce-4cb5-45b0-8006-8fd19a000000",
        "604dd9db-4cb5-45b0-8006-925048000000",
        "604d564b-4cb5-45b0-8006-8fe605000000",
      ]);
    });

    it("splits the old site's parties of the quiz of 600+ questions into ideologies and parties, and leaves out the public figures and the unfinished ones", async () => {
      const orientations = await loadOrientations("600-pytan");
      const nameOf = new Map(
        orientations.map(({ id, generalName }) => [id, generalName.pl]),
      );
      const [header] = TEMPORARY_RESULT_MODULE_LISTS["600-pytan"];
      const groups = ["Ideologie", "Partie"].map(
        (title) => findRecord("600-pytan", title)?.orientationIds ?? [],
      );
      const listed = groups.flat();
      const oldParties = orientations
        .filter(({ type }) => type === "PARTY")
        .map(({ id }) => id);

      expect(groups.map((ids) => ids.length)).toEqual([57, 27]);
      expect(header.orientationIds).toEqual(groups[0]);
      expect(new Set(listed).size).toBe(listed.length);
      const unlisted = oldParties
        .filter((id) => !listed.includes(id))
        .map((id) => nameOf.get(id));

      expect(unlisted).toHaveLength(30);
      expect(unlisted).toEqual(
        expect.arrayContaining([
          "Socjalizm XXI wieku (niegotowe)",
          "Konserwatywny libertarianizm (niegotowe)",
          "Autorytarny Libertarianizm (niegotowe)",
          "Neoluddyzm (niegotowe)",
        ]),
      );
      expect(listed.every((id) => oldParties.includes(id))).toBe(true);
      expect(findRecord("600-pytan", "Cechy")?.orientationIds?.length).toBe(55);
    });
  });

  // The social quizzes, read against their bundles: the header and the
  // closest-type card name the types the quiz sorts a taker into, the axes
  // module draws every axis, and the traits module or the bar names the rest.
  describe("given the social quizzes and their bundles", () => {
    const loadBundle = async (slug: string) =>
      quizBundleSchema.parse(await TEMPORARY_MOCKED_QUIZZES[slug].load());
    const toAxisEnds = (axes: Awaited<ReturnType<typeof loadBundle>>["axes"]) =>
      new Set(
        axes.flatMap(({ positiveOrientations, negativeOrientations }) => [
          ...positiveOrientations,
          ...negativeOrientations,
        ]),
      );

    it("sorts a taker of the quiz on musical taste into the twelve listener types at the ends of its axes, and shows its five traits apart", async () => {
      const { survey, axes } = await loadBundle("preferencje-muzyczne");
      const ends = toAxisEnds(axes);
      const ids = survey.orientations.map(({ id }) => id);
      const [header, axesModule, archetype, traits] =
        TEMPORARY_RESULT_MODULE_LISTS["preferencje-muzyczne"];

      expect(header.orientationIds).toEqual(ids.filter((id) => ends.has(id)));
      expect(header.orientationIds).toHaveLength(12);
      expect(archetype.orientationIds).toEqual(header.orientationIds);
      expect(axesModule.axisIds).toEqual(axes.map(({ id }) => id));
      expect(traits.orientationIds).toEqual(ids.filter((id) => !ends.has(id)));
      expect(traits.orientationIds).toHaveLength(5);
    });

    it("sorts a taker of the test of masculinity into the six types of man its effects feed, and shows its seven traits", async () => {
      const { survey, axes } = await loadBundle("test-meskosci");
      const ends = toAxisEnds(axes);
      const types = survey.orientations
        .filter(({ type }) => type === "PARTY")
        .map(({ generalName }) => generalName.pl);
      const nameOf = new Map(
        survey.orientations.map(({ id, generalName }) => [id, generalName.pl]),
      );
      const [header, axesModule, archetype, traits] =
        TEMPORARY_RESULT_MODULE_LISTS["test-meskosci"];

      expect(types).toEqual([
        "Simp",
        "Mizogin",
        "Galant",
        "Dres",
        "Spermiarz",
        "Luzak",
      ]);
      expect((header.orientationIds ?? []).map((id) => nameOf.get(id))).toEqual(
        types,
      );
      expect(archetype.orientationIds).toEqual(header.orientationIds);
      expect(axesModule.axisIds).toEqual(axes.map(({ id }) => id));
      expect(
        (traits.orientationIds ?? []).every(
          (id) => !ends.has(id) && nameOf.has(id),
        ),
      ).toBe(true);
      expect(traits.orientationIds).toHaveLength(7);
    });

    it("names the fourteen schools at the ends of the seven axes of the philosophical quiz in its header and its bar", async () => {
      const { survey, axes } = await loadBundle("filozoficzny");
      const ends = toAxisEnds(axes);
      const ids = survey.orientations.map(({ id }) => id);
      const [header, axesModule, schools] =
        TEMPORARY_RESULT_MODULE_LISTS.filozoficzny;

      expect(ids).toHaveLength(14);
      expect(ids.every((id) => ends.has(id))).toBe(true);
      expect(header.orientationIds).toEqual(ids);
      expect(schools.orientationIds).toEqual(ids);
      expect(axesModule.axisIds).toEqual(axes.map(({ id }) => id));
      expect(axes).toHaveLength(7);
    });

    it("ranks a taker of the quiz on sexual orientation by the four orientations its effects feed, draws its two axes, and shows its one trait", async () => {
      const { survey, axes } = await loadBundle("orientacja-seksualna");
      const ends = toAxisEnds(axes);
      const parties = survey.orientations
        .filter(({ type }) => type === "PARTY")
        .map(({ id }) => id);
      const nameOf = new Map(
        survey.orientations.map(({ id, generalName }) => [id, generalName.pl]),
      );
      const [header, axesModule, ranking, traits] =
        TEMPORARY_RESULT_MODULE_LISTS["orientacja-seksualna"];

      expect(parties.map((id) => nameOf.get(id))).toEqual([
        "Homoseksualizm",
        "Aseksualizm",
        "Biseksualizm",
        "Heteroseksualizm",
      ]);
      expect(header.orientationIds).toEqual(parties);
      expect(ranking.orientationIds).toEqual(parties);
      expect(axesModule.axisIds).toEqual(axes.map(({ id }) => id));
      expect(axes).toHaveLength(2);
      expect(
        (traits.orientationIds ?? []).map((id) => [
          nameOf.get(id),
          ends.has(id),
        ]),
      ).toEqual([["Super Straight", false]]);
    });
  });

  describe.each(MOCKED_SLUGS)("given the mock of %s", (slug) => {
    const source = TEMPORARY_MOCKED_QUIZZES[slug];

    it("holds the orientations and the axes the fixture names, in order", async () => {
      const { survey, axes } = quizBundleSchema.parse(await source.load());

      expect({
        orientationIds: survey.orientations.map(({ id }) => id),
        axisIds: axes.map(({ id }) => id),
      }).toEqual(MOCKED_QUIZ_IDS[slug]);
    });

    // A result of the quiz as the mock serves it, read with the sections of
    // its bundle (as from the API) and with the app's own list.
    it("draws every module of its list for a result of the quiz", async () => {
      const quiz = toMockedQuiz(await source.load(), source.legacySurveyId);
      const read = readSurvey(quiz.survey, quiz.sections, quiz.surveyId, "pl");

      expect(read.status).toBe(SurveyLoadStatus.Ready);

      if (read.status !== SurveyLoadStatus.Ready) return;

      const ownList: Survey = {
        ...read.survey,
        resultModules: readSurveyResultModules(
          undefined,
          { slug, language: "pl" },
          {
            orientationIds: new Set(QUIZ_IDS[slug].orientationIds),
            axisIds: new Set(QUIZ_IDS[slug].axisIds),
          },
        ),
      };

      const hasHeader = TEMPORARY_RESULT_MODULE_LISTS[slug].some(
        ({ type }) => type === "header",
      );

      for (const survey of [read.survey, ownList]) {
        const { header, modules } = resolveResult(survey, answerFirst(survey));

        expect(header?.orientation !== undefined).toBe(hasHeader);
        expect(modules.map(({ position }) => position)).toEqual(
          TEMPORARY_RESULT_MODULE_LISTS[slug]
            .filter(({ type }) => type !== "header")
            .map(({ position }) => position),
        );
      }

      expect(ownList.resultModules.length).toBe(
        read.survey.resultModules.length,
      );
    });
  });
});

describe("the comparison names of the lists", () => {
  it("names the comparison of every quiz whose list has a header, and of no other (QUIZ_COMPARE_LABELS)", () => {
    expect(Object.keys(QUIZ_COMPARE_LABELS)).toEqual(
      Object.entries(TEMPORARY_RESULT_MODULE_LISTS)
        .filter(([, records]) => records.some(({ type }) => type === "header"))
        .map(([slug]) => slug),
    );
  });
});
