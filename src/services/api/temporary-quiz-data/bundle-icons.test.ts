import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import {
  type QuizBundle,
  quizBundleSchema,
} from "@/services/api/schemas/quizBundle";
import { isOrientationIconId } from "@/utils/orientation-icon/isOrientationIconId";

import {
  TEMPORARY_DRAFT_QUIZZES,
  TEMPORARY_MOCKED_QUIZZES,
} from "./mocked-quizzes";

// The icons the old quizzes get in place of the old site's pictures (#775):
// the id of each is the orientation's image in the quiz's own data
// (`legacy-<slug>.json`, so its bundle) - no code names them.

const readBundle = (slug: string): QuizBundle =>
  quizBundleSchema.parse(
    JSON.parse(
      readFileSync(
        resolve(
          `src/services/api/temporary-quiz-data/quiz-bundle-${slug}.json`,
        ),
        "utf8",
      ),
    ),
  );

// By quiz: how many orientations keep their picture - only parties and
// people, by their logos and photos.
const KEPT_PICTURES: Record<string, number> = {
  "2137values": 0,
  "600-pytan": 53,
  "eurowyborczy-2024": 7,
  filozoficzny: 0,
  "kraje-starozytne": 0,
  "orientacja-seksualna": 0,
  "polityka-usa": 2,
  "polskie-lata-90": 12,
  "preferencje-muzyczne": 0,
  "test-meskosci": 0,
  "wyborczy-2023": 6,
};

describe("the icons of the mocked quizzes", () => {
  it("are checked for every mocked quiz", () => {
    expect(Object.keys(KEPT_PICTURES).sort()).toEqual(
      Object.keys(TEMPORARY_MOCKED_QUIZZES)
        .filter(
          (slug) =>
            slug !== "warszawski-radar-wyborczy" &&
            !TEMPORARY_DRAFT_QUIZZES.includes(slug),
        )
        .sort(),
    );
  });

  describe.each(Object.keys(KEPT_PICTURES))(
    "given the bundle of the quiz %s",
    (slug) => {
      const bundle = readBundle(slug);
      const { orientations } = bundle.survey;

      it("draws every ideology with an icon of the set, and keeps only the pictures of parties and people", () => {
        const kept = orientations.filter(
          ({ logoUrl }) => !isOrientationIconId(logoUrl),
        );

        expect(kept.filter(({ type }) => type !== "PARTY")).toEqual([]);
        expect(kept).toHaveLength(KEPT_PICTURES[slug]);
      });

      it("never draws the two poles of an axis with one icon", () => {
        const imageOf = (id: string) =>
          orientations.find((orientation) => orientation.id === id)?.logoUrl;

        for (const axis of bundle.axes) {
          const negative = axis.negativeOrientations.map(imageOf);
          const positive = axis.positiveOrientations.map(imageOf);

          expect([
            axis.name,
            negative.filter((image) => positive.includes(image)),
          ]).toEqual([axis.name, []]);
        }
      });
    },
  );
});
