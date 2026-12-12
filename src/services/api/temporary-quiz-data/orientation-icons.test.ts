import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import {
  type QuizBundle,
  quizBundleSchema,
} from "@/services/api/schemas/quizBundle";
import { toOrientationIconUrl } from "@/utils/orientation/toOrientationIconUrl";

import { TEMPORARY_MOCKED_QUIZZES } from "./mocked-quizzes";
import { TEMPORARY_ORIENTATION_ICONS } from "./orientation-icons";

// The icons the quizzes that are not official get in place of the old site's
// pictures (#775), as the committed bundles carry them.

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

// The quizzes the owner calls official: they keep their images and avatars.
const OFFICIAL_QUIZZES = [
  "mypolitics",
  "prezydencki2025",
  "wyborczy-2023",
  "warszawski-radar-wyborczy",
  "eurowyborczy-2024",
];

// By quiz: how many orientations keep their picture - only parties and
// people, by their logos and photos.
const KEPT_PICTURES: Record<string, number> = {
  "2137values": 0,
  "600-pytan": 53,
  filozoficzny: 0,
  "kraje-starozytne": 0,
  "polityka-usa": 2,
  "polskie-lata-90": 12,
  "preferencje-muzyczne": 0,
  "test-meskosci": 0,
};

describe("TEMPORARY_ORIENTATION_ICONS", () => {
  it("names only mocked quizzes, and none of the official ones", () => {
    const slugs = Object.keys(TEMPORARY_ORIENTATION_ICONS);

    expect(
      slugs.filter((slug) => !Object.hasOwn(TEMPORARY_MOCKED_QUIZZES, slug)),
    ).toEqual([]);
    expect(slugs.filter((slug) => OFFICIAL_QUIZZES.includes(slug))).toEqual([]);
    expect([...slugs].sort()).toEqual(Object.keys(KEPT_PICTURES).sort());
  });

  describe.each(Object.keys(TEMPORARY_ORIENTATION_ICONS))(
    "given the bundle of the quiz %s",
    (slug) => {
      const bundle = readBundle(slug);
      const { orientations } = bundle.survey;
      const icons = TEMPORARY_ORIENTATION_ICONS[slug];
      const iconOf = (type: keyof typeof icons, name?: string) =>
        name === undefined ? undefined : icons[type]?.[name];

      it("holds the id of its icon as the image of every orientation given one, drawn as that icon", () => {
        for (const { type, generalName, logoUrl } of orientations) {
          const icon = iconOf(type, generalName.pl);

          if (icon === undefined) continue;

          expect([generalName.pl, logoUrl]).toEqual([generalName.pl, icon]);
          expect(toOrientationIconUrl(logoUrl ?? "")).toBeDefined();
        }
      });

      it("draws every ideology with an icon, and keeps only the pictures of parties and people", () => {
        const kept = orientations.filter(
          ({ type, generalName }) => iconOf(type, generalName.pl) === undefined,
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
