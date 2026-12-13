import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { quizBundleSchema } from "@/services/api/schemas/quizBundle";

import { TEMPORARY_MOCKED_QUIZZES } from "./mocked-quizzes";
import { TEMPORARY_ORIENTATION_NAMES } from "./orientation-names";

// The corrected names of the old quizzes' orientations, as the committed
// bundles carry them, and the old data they correct, which stays as it was
// exported.

const readJson = (file: string): unknown =>
  JSON.parse(
    readFileSync(
      resolve(`src/services/api/temporary-quiz-data/${file}`),
      "utf8",
    ),
  );

interface LegacyNames {
  quiz: {
    orientations: Array<{ type: string; generalName: { pl?: string | null } }>;
  };
  effects: { parties?: Array<{ name: string }> };
}

describe("TEMPORARY_ORIENTATION_NAMES", () => {
  it("names only mocked quizzes", () => {
    expect(
      Object.keys(TEMPORARY_ORIENTATION_NAMES).filter(
        (slug) => !Object.hasOwn(TEMPORARY_MOCKED_QUIZZES, slug),
      ),
    ).toEqual([]);
  });

  describe.each(Object.keys(TEMPORARY_ORIENTATION_NAMES))(
    "given the corrected names of the mocked quiz %s",
    (slug) => {
      const given = Object.entries(TEMPORARY_ORIENTATION_NAMES[slug]).flatMap(
        ([type, byName = {}]) =>
          Object.entries(byName).map(([oldName, newName]) => ({
            type,
            oldName,
            newName,
          })),
      );
      const { orientations } = quizBundleSchema.parse(
        readJson(`quiz-bundle-${slug}.json`),
      ).survey;
      const legacy = readJson(`legacy-${slug}.json`) as LegacyNames;
      const legacyNames = new Set([
        ...legacy.quiz.orientations.map(
          ({ type, generalName }) => `${type} ${generalName.pl}`,
        ),
        ...(legacy.effects.parties ?? []).map(({ name }) => `PARTY ${name}`),
      ]);

      it("corrects names the old data holds, which keeps them", () => {
        for (const { type, oldName } of given) {
          expect(legacyNames).toContain(`${type} ${oldName}`);
        }
      });

      it("is in the bundle under the corrected name only", () => {
        const names = orientations.map(
          ({ type, generalName }) => `${type} ${generalName.pl}`,
        );

        for (const { type, oldName, newName } of given) {
          expect(names).toContain(`${type} ${newName}`);
          expect(names).not.toContain(`${type} ${oldName}`);
        }
      });
    },
  );
});
