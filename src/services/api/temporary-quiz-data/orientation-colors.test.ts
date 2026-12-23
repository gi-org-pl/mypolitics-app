import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { ORIENTATION_PALETTE } from "@/constants/color";
import { MOCK_DEFAULT_COLOR } from "@/constants/quiz-mocks";
import { quizBundleSchema } from "@/services/api/schemas/quizBundle";
import { toQuizBundle } from "@/services/api/utils/quiz-bundle/toQuizBundle";
import type { LegacyQuizFiles } from "@/types/quiz-mock";
import { getContrastRatio } from "@/utils/color/getContrastRatio";
import { toOrientationColor } from "@/utils/orientation/toOrientationColor";
import { isOrientationIconId } from "@/utils/orientation-icon/isOrientationIconId";

import { TEMPORARY_RESULT_MODULE_LISTS } from "./index";
import {
  TEMPORARY_DRAFT_QUIZZES,
  TEMPORARY_MOCKED_QUIZZES,
} from "./mocked-quizzes";
import { TEMPORARY_ORIENTATION_AVATARS } from "./orientation-avatars";
import { TEMPORARY_ORIENTATION_COLORS } from "./orientation-colors";
import { TEMPORARY_ORIENTATION_NAMES } from "./orientation-names";

// The colours the old quizzes get in place of the old site's (#550, #775),
// and a quiz made as a draft in place of none, as the committed bundles carry
// them.

const readJson = (file: string): unknown =>
  JSON.parse(
    readFileSync(
      resolve(`src/services/api/temporary-quiz-data/${file}`),
      "utf8",
    ),
  );

describe("TEMPORARY_ORIENTATION_COLORS", () => {
  it("names only mocked quizzes", () => {
    expect(
      Object.keys(TEMPORARY_ORIENTATION_COLORS).filter(
        (slug) => !Object.hasOwn(TEMPORARY_MOCKED_QUIZZES, slug),
      ),
    ).toEqual([]);
  });

  describe.each(Object.keys(TEMPORARY_ORIENTATION_COLORS))(
    "given the colours of the mocked quiz %s",
    (slug) => {
      const colors = TEMPORARY_ORIENTATION_COLORS[slug];
      const given = Object.entries(colors).flatMap(([type, byName = {}]) =>
        Object.entries(byName).map(([name, id]) => ({ type, name, id })),
      );
      const { orientations } = quizBundleSchema.parse(
        readJson(`quiz-bundle-${slug}.json`),
      ).survey;
      const findColor = (type: string, name: string) =>
        orientations.find(
          (orientation) =>
            orientation.type === type && orientation.generalName.pl === name,
        )?.color;

      it("gives every one a palette id", () => {
        for (const { id } of given) {
          expect(Number.isInteger(id)).toBe(true);
          expect(id).toBeGreaterThanOrEqual(1);
          expect(id).toBeLessThanOrEqual(ORIENTATION_PALETTE.length);
        }
      });

      it("is in the bundle as the palette id, drawn as its palette colour", () => {
        for (const { type, name, id } of given) {
          const color = findColor(type, name);

          expect(color).toBe(String(id));
          expect(toOrientationColor(color)).toBe(ORIENTATION_PALETTE[id - 1]);
        }
      });

      it("gives no two orientations of one card the same colour, where the palette has enough", () => {
        const bundle = quizBundleSchema.parse(
          readJson(`quiz-bundle-${slug}.json`),
        );
        const isGiven = (type: string, name?: string) =>
          given.some((each) => each.type === type && each.name === name);

        for (const section of bundle.resultSections) {
          const poleIds = bundle.axes
            .filter(({ id }) => section.axisIds?.includes(id))
            .flatMap((axis) => [
              ...axis.negativeOrientations,
              ...axis.positiveOrientations,
            ]);
          const shown = [
            ...new Set([...(section.orientationIds ?? []), ...poleIds]),
          ].flatMap((id) => orientations.find((each) => each.id === id) ?? []);
          const colorsShown = shown.map(({ color }) =>
            toOrientationColor(color)?.toLowerCase(),
          );
          // A card of more orientations than the palette has colours repeats
          // each as few times as it can.
          const timesAllowed = Math.ceil(
            shown.length / ORIENTATION_PALETTE.length,
          );

          for (const { type, generalName, color } of shown) {
            if (!isGiven(type, generalName.pl)) continue;

            const drawn = toOrientationColor(color)?.toLowerCase();
            const times = colorsShown.filter((each) => each === drawn).length;

            expect([generalName.pl, times <= timesAllowed]).toEqual([
              generalName.pl,
              true,
            ]);
          }
        }
      });

      // A quiz made as a draft has no data of the old site.
      if (TEMPORARY_DRAFT_QUIZZES.includes(slug)) return;

      it("keeps the colour of an orientation drawn by its own image", () => {
        // Built with the corrected names, which the colours are given by.
        const { survey } = toQuizBundle(
          readJson(`legacy-${slug}.json`) as LegacyQuizFiles,
          TEMPORARY_RESULT_MODULE_LISTS[slug],
          TEMPORARY_ORIENTATION_AVATARS[slug],
          {},
          {},
          [],
          {},
          TEMPORARY_ORIENTATION_NAMES[slug],
        );

        for (const { type, name } of given) {
          const orientation = survey.orientations.find(
            (each) => each.type === type && each.generalName.pl === name,
          );

          if (
            orientation?.avatar === undefined &&
            !isOrientationIconId(orientation?.logoUrl)
          ) {
            expect([name, orientation?.color]).toEqual([
              name,
              MOCK_DEFAULT_COLOR,
            ]);
          }
        }
      });
    },
  );

  describe("given the bundle of local-government", () => {
    const WHITE_TEXT_CONTRAST = 4.5;
    const { survey, axes } = quizBundleSchema.parse(
      readJson("quiz-bundle-local-government.json"),
    );
    const colorOf = (id: string) =>
      toOrientationColor(
        survey.orientations.find((orientation) => orientation.id === id)?.color,
      );

    it("gives every orientation a colour white text reads on", () => {
      for (const { id, generalName } of survey.orientations) {
        const contrast = getContrastRatio(colorOf(id), "#ffffff") ?? 0;

        expect([generalName.pl, contrast >= WHITE_TEXT_CONTRAST]).toEqual([
          generalName.pl,
          true,
        ]);
      }
    });

    it.each(["IDENTITY", "VALUE"])("gives each %s its own colour", (type) => {
      const colors = survey.orientations
        .filter((orientation) => orientation.type === type)
        .map(({ id }) => colorOf(id));

      expect(colors.length).toBeGreaterThan(1);
      expect(new Set(colors).size).toBe(colors.length);
    });

    it("gives the two sides of every axis different colours", () => {
      expect(axes.length).toBeGreaterThan(0);

      for (const { negativeOrientations, positiveOrientations } of axes) {
        const negative = negativeOrientations.map(colorOf);

        for (const id of positiveOrientations) {
          expect(negative).not.toContain(colorOf(id));
        }
      }
    });
  });
});
