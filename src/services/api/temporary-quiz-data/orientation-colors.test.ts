import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { ORIENTATION_PALETTE } from "@/constants/color";
import { MOCK_DEFAULT_COLOR } from "@/constants/quiz-mocks";
import { quizBundleSchema } from "@/services/api/schemas/quizBundle";
import { toQuizBundle } from "@/services/api/utils/quiz-bundle/toQuizBundle";
import type { LegacyQuizFiles } from "@/types/quiz-mock";
import { toOrientationColor } from "@/utils/orientation/toOrientationColor";

import { TEMPORARY_RESULT_MODULE_LISTS } from "./index";
import { TEMPORARY_MOCKED_QUIZZES } from "./mocked-quizzes";
import { TEMPORARY_ORIENTATION_AVATARS } from "./orientation-avatars";
import { TEMPORARY_ORIENTATION_COLORS } from "./orientation-colors";

// The colours the old quizzes got for the orientations the old site gave
// none (#550), as the committed bundles carry them.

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

  describe.each(
    Object.keys(TEMPORARY_ORIENTATION_COLORS),
  )("given the colours of the mocked quiz %s", (slug) => {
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

    it("gives no two orientations of the quiz the same colour", () => {
      const ids = given.map(({ id }) => id);
      const otherColors = orientations
        .filter(
          ({ type, generalName }) =>
            !given.some(
              (each) => each.type === type && each.name === generalName.pl,
            ),
        )
        .map(({ color }) => toOrientationColor(color)?.toLowerCase());

      expect(new Set(ids).size).toBe(ids.length);

      for (const { id } of given) {
        expect(otherColors).not.toContain(
          ORIENTATION_PALETTE[id - 1].toLowerCase(),
        );
      }
    });

    it("colours only orientations the old site gave no colour", () => {
      const { survey } = toQuizBundle(
        readJson(`legacy-${slug}.json`) as LegacyQuizFiles,
        TEMPORARY_RESULT_MODULE_LISTS[slug],
        TEMPORARY_ORIENTATION_AVATARS[slug],
      );

      for (const { type, name } of given) {
        expect(
          survey.orientations.find(
            (orientation) =>
              orientation.type === type && orientation.generalName.pl === name,
          )?.color,
        ).toBe(MOCK_DEFAULT_COLOR);
      }
    });
  });
});
