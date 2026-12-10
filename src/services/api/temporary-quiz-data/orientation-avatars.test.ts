import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { AVATAR_STRING_MAX_LENGTH } from "@/constants/avatar/avatarRegistry";
import { AVATAR_DEFAULT_SYMBOL } from "@/constants/avatar/avatarSymbols";
import {
  type QuizBundle,
  quizBundleSchema,
} from "@/services/api/schemas/quizBundle";
import type { AvatarValue } from "@/types/avatar";
import { readAvatarString } from "@/utils/avatar/string/readAvatarString";

import { TEMPORARY_MOCKED_QUIZZES } from "./mocked-quizzes";
import { TEMPORARY_ORIENTATION_AVATARS } from "./orientation-avatars";

// The avatars the old quizzes got in place of their generic icons (#542), as
// the committed bundles carry them: every string reads back as the avatar it
// was written from, and each quiz has the kinds it was meant to have.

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

const kindOf = (avatar: AvatarValue) => {
  if (avatar.kind === "emoji") return "emoji";

  return avatar.config.style === "05" ? "symbol" : "person";
};

// What an avatar is drawn as: the emoji, or the style, the symbol and, for a
// person, the parts and colours.
const toLook = (avatar: AvatarValue) =>
  avatar.kind === "emoji"
    ? { emoji: avatar.emoji }
    : {
        style: avatar.config.style,
        symbol: avatar.config.symbol,
        ...(avatar.config.style === "05"
          ? {}
          : { parts: avatar.config.parts, colors: avatar.config.colors }),
      };

// By quiz: how many orientations got each kind of avatar, and how many kept
// their image (logos of parties and candidates, photos, and the names no
// symbol fits).
const SUMMARY: Record<string, Record<string, number>> = {
  "2137values": { symbol: 42, kept: 0 },
  "600-pytan": { symbol: 126, kept: 83 },
  "eurowyborczy-2024": { symbol: 5, kept: 7 },
  filozoficzny: { symbol: 14, kept: 0 },
  "kraje-starozytne": { symbol: 8, kept: 0 },
  "polityka-usa": { symbol: 9, kept: 2 },
  "polskie-lata-90": { symbol: 19, kept: 12 },
  "preferencje-muzyczne": { emoji: 17, kept: 0 },
  "test-meskosci": { symbol: 15, person: 6, kept: 0 },
  "warszawski-radar-wyborczy": { kept: 12 },
  "wyborczy-2023": { symbol: 13, kept: 6 },
};

// The orientations no symbol fits: they keep their image until the owner
// decides (#542). The three of test-meskosci got symbols of their own (#779).
const NO_FITTING_SYMBOL: Record<string, string[]> = {
  "600-pytan": [
    "Dzień Sznura",
    "Antysemityzm",
    "Narodowy Socjalizm",
    "Narodowy bolszewizm",
    "Strasseryzm",
    "Polski falangizm",
  ],
};

describe("TEMPORARY_ORIENTATION_AVATARS", () => {
  it("names only mocked quizzes: the two quizzes in the API keep their images", () => {
    expect(
      Object.keys(TEMPORARY_ORIENTATION_AVATARS).filter(
        (slug) => !Object.hasOwn(TEMPORARY_MOCKED_QUIZZES, slug),
      ),
    ).toEqual([]);
    expect(TEMPORARY_ORIENTATION_AVATARS).not.toHaveProperty("mypolitics");
    expect(TEMPORARY_ORIENTATION_AVATARS).not.toHaveProperty("prezydencki2025");
  });

  describe.each(Object.keys(TEMPORARY_MOCKED_QUIZZES))(
    "given the bundle of the mocked quiz %s",
    (slug) => {
      const { orientations } = readBundle(slug).survey;
      const avatars = TEMPORARY_ORIENTATION_AVATARS[slug] ?? {};

      it("holds a string that reads back as its avatar for every orientation given one, and none for the rest", () => {
        for (const { type, generalName, avatar } of orientations) {
          const given = avatars[type]?.[generalName.pl ?? ""];

          if (!given) {
            expect(avatar).toBeUndefined();
            continue;
          }
          const read = readAvatarString(avatar ?? "", AVATAR_DEFAULT_SYMBOL);

          expect(avatar?.length).toBeLessThanOrEqual(AVATAR_STRING_MAX_LENGTH);
          expect(read && toLook(read)).toEqual(toLook(given));
        }
      });

      it("has the avatars of its summary", () => {
        const counts: Record<string, number> = { kept: 0 };

        for (const { type, generalName } of orientations) {
          const given = avatars[type]?.[generalName.pl ?? ""];
          const kind = given ? kindOf(given) : "kept";

          counts[kind] = (counts[kind] ?? 0) + 1;
        }

        expect(counts).toEqual(SUMMARY[slug]);
      });

      it("draws people only for the types of man of the masculinity quiz, and emoji only in the music quiz", () => {
        const kinds = new Set(
          orientations.flatMap(({ type, generalName }) => {
            const given = avatars[type]?.[generalName.pl ?? ""];

            return given ? [`${type} ${kindOf(given)}`] : [];
          }),
        );

        expect(kinds.has("PARTY person")).toBe(slug === "test-meskosci");
        expect(kinds.has("IDEOLOGY person")).toBe(false);
        expect(kinds.has("IDEOLOGY emoji")).toBe(
          slug === "preferencje-muzyczne",
        );
      });

      it("leaves the names no symbol fits with their images", () => {
        const kept = new Set(
          orientations
            .filter(({ avatar }) => avatar === undefined)
            .map(({ generalName }) => generalName.pl),
        );

        for (const name of NO_FITTING_SYMBOL[slug] ?? []) {
          expect(kept).toContain(name);
        }
      });
    },
  );
});
