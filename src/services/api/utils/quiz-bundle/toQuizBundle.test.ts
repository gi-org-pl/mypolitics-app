import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import { describe, expect, it } from "vitest";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { quizBundleSchema } from "@/services/api/schemas/quizBundle";
import { TEMPORARY_RESULT_MODULE_LISTS } from "@/services/api/temporary-quiz-data";
import {
  TEMPORARY_DRAFT_QUIZZES,
  TEMPORARY_MOCKED_QUIZZES,
} from "@/services/api/temporary-quiz-data/mocked-quizzes";
import { TEMPORARY_ORIENTATION_AVATARS } from "@/services/api/temporary-quiz-data/orientation-avatars";
import { TEMPORARY_ORIENTATION_COLORS } from "@/services/api/temporary-quiz-data/orientation-colors";
import { TEMPORARY_ORIENTATION_IMAGES } from "@/services/api/temporary-quiz-data/orientation-images";
import { TEMPORARY_ORIENTATION_NAMES } from "@/services/api/temporary-quiz-data/orientation-names";
import { TEMPORARY_PARTY_TILE_COLORS } from "@/services/api/temporary-quiz-data/party-tile-colors";
import { TEMPORARY_QUIZ_DESCRIPTIONS } from "@/services/api/temporary-quiz-data/quiz-descriptions";
import type { OwnResultModule } from "@/types/results";
import { toQuizApiTags } from "@/utils/quiz-tags/toQuizApiTags";

import {
  LEGACY_IDS,
  legacyEffects,
  legacyQuiz,
  legacyQuizFiles,
  MOCK_IDS,
} from "./legacyQuiz.fixtures";
import { toQuizBundle } from "./toQuizBundle";

// The generator of the bundles the mock serves: run with
// UPDATE_QUIZ_BUNDLES=true, it writes the bundle of every mocked quiz from the
// data of the old site (`legacy-<slug>.json`: the export of
// quiz-conversion-bot and the effects read from the old GraphQL API), the
// app's own list of the quiz, the avatars, images and colours its
// orientations get and the descriptions it and its orientations get. Without it, it checks that every committed bundle is still what its
// sources give. All of them are temporary data, in `TEMPORARY_QUIZ_DATA`.
const isUpdate = process.env.UPDATE_QUIZ_BUNDLES === "true";
const TEMPORARY_QUIZ_DATA = "src/services/api/temporary-quiz-data";
const toLegacyPath = (slug: string) =>
  resolve(`${TEMPORARY_QUIZ_DATA}/legacy-${slug}.json`);
const toBundlePath = (slug: string) =>
  resolve(`${TEMPORARY_QUIZ_DATA}/quiz-bundle-${slug}.json`);

const findCatalogueEntry = (slug: string) => {
  const entry = QUIZ_CATALOGUE.find((quiz) => quiz.slug === slug);

  if (!entry) throw new Error(`No quiz ${slug} in the catalogue`);

  return entry;
};

const section: OwnResultModule = {
  id: "e7a3dbe2-b263-444a-b686-f7c801c17879",
  type: "header",
  position: 0,
  orientationIds: [MOCK_IDS.left, MOCK_IDS.right],
  copies: [{ key: "label.link", value: { pl: "Program", en: "Programme" } }],
};

describe("toQuizBundle", () => {
  describe("given the files of a quiz of the old site and its own list", () => {
    const bundle = toQuizBundle(legacyQuizFiles, [section]);

    it("is a bundle the API takes", () => {
      expect(quizBundleSchema.safeParse(bundle).success).toBe(true);
    });

    it("names the project after the quiz, in its language", () => {
      expect(bundle.project).toEqual({
        name: { pl: "Test na kraje testowe" },
        defaultLanguage: "pl",
        supportedLanguages: ["pl"],
      });
    });

    it("sends the axes on their own, with their own identifiers", () => {
      expect(bundle.axes).toEqual([
        {
          id: MOCK_IDS.axis,
          name: "Lewica-Prawica",
          description: "Lewica-Prawica",
          type: "axis",
          positiveOrientations: [MOCK_IDS.right],
          negativeOrientations: [MOCK_IDS.left],
        },
      ]);
      expect(bundle.survey).not.toHaveProperty("axis");
    });

    it("holds the list as result sections, each without its identifier", () => {
      expect(bundle.resultSections).toEqual([
        {
          type: "header",
          position: 0,
          orientationIds: [MOCK_IDS.left, MOCK_IDS.right],
          copies: [
            { key: "label.link", value: { pl: "Program", en: "Programme" } },
          ],
        },
      ]);
    });
  });

  describe("given avatars for its orientations", () => {
    it("writes each as the avatar string of the orientation of its type and name", () => {
      const bundle = toQuizBundle(legacyQuizFiles, [], {
        IDEOLOGY: {
          Lewica: {
            kind: "drawing",
            config: {
              style: "05",
              symbol: "mp-rose",
              preset: "m",
              parts: {},
              colors: {},
            },
          },
        },
      });

      expect(
        bundle.survey.orientations.map(({ generalName, avatar }) => [
          generalName.pl,
          avatar,
        ]),
      ).toContainEqual(["Lewica", "1;3;1:293"]);
      expect(
        bundle.survey.orientations.filter(({ avatar }) => avatar),
      ).toHaveLength(1);
    });
  });

  describe("given an orientation whose image is an icon of the app's set", () => {
    it("keeps the id of the icon as its image", () => {
      const bundle = toQuizBundle(
        {
          ...legacyQuizFiles,
          quiz: {
            ...legacyQuiz,
            orientations: legacyQuiz.orientations.map((orientation) =>
              orientation.generalName.pl === "Lewica"
                ? { ...orientation, logoUrl: "mp-rose" }
                : orientation,
            ),
          },
        },
        [],
      );

      expect(
        bundle.survey.orientations.map(({ generalName, logoUrl }) => [
          generalName.pl,
          logoUrl,
        ]),
      ).toContainEqual(["Lewica", "mp-rose"]);
    });
  });

  describe("given images for its orientations", () => {
    it("writes the address of each as the image of the orientation of its type and name", () => {
      const tile =
        "https://assets.mypolitics.pl/assets/library/party-testowa.0123abcd.svg";
      const bundle = toQuizBundle(legacyQuizFiles, [], {}, {}, {}, [], {
        PARTY: { "Partia Testowa": tile },
      });

      expect(
        bundle.survey.orientations.map(({ generalName, logoUrl }) => [
          generalName.pl,
          logoUrl,
        ]),
      ).toContainEqual(["Partia Testowa", tile]);
    });
  });

  describe("given colours for its orientations", () => {
    it("writes each as the palette id of the orientation of its type and name", () => {
      const bundle = toQuizBundle(
        legacyQuizFiles,
        [],
        {},
        { PARTY: { "Partia Testowa": 22 } },
      );

      expect(
        bundle.survey.orientations.map(({ generalName, color }) => [
          generalName.pl,
          color,
        ]),
      ).toContainEqual(["Partia Testowa", "22"]);
    });
  });

  describe("given corrected names for its orientations", () => {
    it("writes each in place of the old name, and names an axis after its corrected pole", () => {
      const bundle = toQuizBundle(
        legacyQuizFiles,
        [],
        {},
        {},
        {},
        [],
        {},
        { IDEOLOGY: { Lewica: "Lewica demokratyczna" } },
      );

      expect(
        bundle.survey.orientations.map(({ generalName }) => generalName.pl),
      ).toContain("Lewica demokratyczna");
      expect(bundle.axes[0].name).toBe("Lewica demokratyczna-Prawica");
    });

    it("gives the colours and the descriptions by the corrected name, and keeps the icon of the data", () => {
      const { survey } = toQuizBundle(
        {
          ...legacyQuizFiles,
          quiz: {
            ...legacyQuiz,
            orientations: legacyQuiz.orientations.map((orientation) =>
              orientation.generalName.pl === "Lewica"
                ? { ...orientation, logoUrl: "mp-rose" }
                : orientation,
            ),
          },
        },
        [],
        {},
        { IDEOLOGY: { "Lewica demokratyczna": 22 } },
        {
          orientations: {
            IDEOLOGY: { "Lewica demokratyczna": "Opis." },
          },
        },
        [],
        {},
        { IDEOLOGY: { Lewica: "Lewica demokratyczna" } },
      );

      expect(
        survey.orientations.find(
          ({ generalName }) => generalName.pl === "Lewica demokratyczna",
        ),
      ).toMatchObject({
        color: "22",
        logoUrl: "mp-rose",
        description: { pl: "Opis." },
      });
    });
  });

  describe("given descriptions for the quiz and its orientations", () => {
    it("writes them in Polish", () => {
      const { survey } = toQuizBundle(
        legacyQuizFiles,
        [],
        {},
        {},
        {
          quiz: "Quiz o krajach testowych.",
          orientations: {
            PARTY: { "Partia Testowa": "Partia z danych testowych." },
          },
        },
      );

      expect(survey.description.pl).toBe("Quiz o krajach testowych.");
      expect(
        survey.orientations.map(({ generalName, description }) => [
          generalName.pl,
          description.pl,
        ]),
      ).toContainEqual(["Partia Testowa", "Partia z danych testowych."]);
    });
  });

  describe("given an axis whose pole the quiz does not have, or one repeated", () => {
    it("leaves it out, and keeps the first of two", () => {
      const [axis] = legacyQuiz.axes;

      expect(
        toQuizBundle(
          {
            quiz: {
              ...legacyQuiz,
              axes: [
                axis,
                { ...axis, name: { pl: "Kopia" } },
                {
                  ...axis,
                  id: "61b3dcb6a18edb0007035a0b",
                  negativeOrientations: "aaaaaaaaaaaaaaaaaaaaaaaa",
                },
              ],
            },
            effects: legacyEffects,
          },
          [],
        ).axes.map(({ id, name }) => [id, name]),
      ).toEqual([[MOCK_IDS.axis, "Lewica-Prawica"]]);
    });
  });

  describe("given a quiz with no axes", () => {
    it("sends none", () => {
      expect(
        toQuizBundle(
          { quiz: { ...legacyQuiz, axes: null }, effects: legacyEffects },
          [],
        ).axes,
      ).toEqual([]);
    });
  });

  describe("given files that do not fit their schemas", () => {
    it("throws", () => {
      expect(() =>
        toQuizBundle(
          { quiz: { ...legacyQuiz, id: "1" }, effects: legacyEffects },
          [],
        ),
      ).toThrow();
      expect(() =>
        toQuizBundle({ quiz: legacyQuiz, effects: { parties: [] } }, []),
      ).toThrow();
    });
  });

  describe("given a list the API would not take as sections", () => {
    it("throws", () => {
      expect(() =>
        toQuizBundle(legacyQuizFiles, [
          { ...section, orientationIds: [LEGACY_IDS.left] },
        ]),
      ).toThrow();
    });
  });

  // A quiz made as a draft has its own generator (`toDraftQuizBundle`).
  describe.each(
    Object.keys(TEMPORARY_MOCKED_QUIZZES).filter(
      (slug) => !TEMPORARY_DRAFT_QUIZZES.includes(slug),
    ),
  )("given the data of the mocked quiz %s on the old site", (slug) => {
    const bundle = toQuizBundle(
      JSON.parse(readFileSync(toLegacyPath(slug), "utf8")),
      TEMPORARY_RESULT_MODULE_LISTS[slug],
      TEMPORARY_ORIENTATION_AVATARS[slug],
      TEMPORARY_ORIENTATION_COLORS[slug],
      TEMPORARY_QUIZ_DESCRIPTIONS[slug],
      toQuizApiTags(findCatalogueEntry(slug)),
      TEMPORARY_ORIENTATION_IMAGES[slug],
      TEMPORARY_ORIENTATION_NAMES[slug],
      TEMPORARY_PARTY_TILE_COLORS,
    );

    if (isUpdate) {
      writeFileSync(
        toBundlePath(slug),
        `${JSON.stringify(bundle, null, 2)}\n`,
        "utf8",
      );
    }

    it("is the bundle the mock serves for it", () => {
      expect(JSON.parse(readFileSync(toBundlePath(slug), "utf8"))).toEqual(
        bundle,
      );
    });
  });
});
