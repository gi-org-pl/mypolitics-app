import { describe, expect, it } from "vitest";

import { AI_KEYS } from "@/constants/ai-authoring";
import {
  ANSWER_STEPS,
  AXIS_KINDS,
  ORIENTATION_KINDS,
  QUESTION_KINDS,
  QUIZ_DRAFT_KEYS,
} from "@/constants/quiz-draft";
import { QUIZ_LANGUAGES } from "@/constants/quiz-languages";
import {
  RESULT_MODULE_COLUMNS,
  RESULT_MODULE_TYPES,
} from "@/constants/results";
import type { QuizDraftEntity } from "@/types/quiz-draft";
import { findKeyDefinition } from "@/utils/quiz-draft/keys/findKeyDefinition";

import { getAiInstruction } from "./getAiInstruction";
import { readAiReply } from "./readAiReply";

const instruction = getAiInstruction();
const names = (value: string) => instruction.includes(`\`${value}\``);
const allowed = new Set(Object.values(AI_KEYS).flat());

// The instruction is what an assistant knows about the format: every value
// the reader takes is in it, and nothing the reader skips is offered.
describe("getAiInstruction()", () => {
  it("carries its version and date", () => {
    expect(instruction).toMatch(
      /^Wersja polecenia: \d+ \(\d{4}-\d{2}-\d{2}\)\./m,
    );
  });

  describe("given the tables the reader checks a reply against", () => {
    it.each([
      ["orientation kinds", Object.keys(ORIENTATION_KINDS)],
      ["axis kinds", Object.keys(AXIS_KINDS)],
      ["question kinds", Object.keys(QUESTION_KINDS)],
      ["answer steps", Object.keys(ANSWER_STEPS)],
      ["result module types", [...RESULT_MODULE_TYPES]],
      ["module columns", [...RESULT_MODULE_COLUMNS]],
      ["quiz languages", Object.keys(QUIZ_LANGUAGES)],
      ["keys a reply may write", [...allowed]],
    ])("names every one of the %s", (_, values) => {
      expect(values.filter((value) => !names(value))).toEqual([]);
    });
  });

  describe("given the keys a reply may write", () => {
    it("has each in the key table of its entity", () => {
      const missing = Object.entries(AI_KEYS).flatMap(([entity, keys]) =>
        keys.filter(
          (key) => !findKeyDefinition(entity as QuizDraftEntity, key),
        ),
      );

      expect(missing).toEqual([]);
    });
  });

  describe("given the keys a reply may not write", () => {
    it("offers none of them", () => {
      const offered = Object.values(QUIZ_DRAFT_KEYS)
        .flatMap((table) => Object.keys(table))
        .map((key) => key.replace(/\.\*$/, "."))
        .filter((key) => !allowed.has(key))
        .filter((key) =>
          key.endsWith(".") ? instruction.includes(`\`${key}`) : names(key),
        );

      expect(offered).toEqual([]);
    });
  });

  describe("given its example", () => {
    const example = instruction.match(/```json\n([\s\S]*?)```/)?.[1] ?? "";

    it("is a reply the reader takes whole", () => {
      const result = readAiReply(example);

      expect(result).toMatchObject({ ok: true, skipped: 0 });
    });

    it("is a complete quiz: two orientations, three questions, an axis and three modules", () => {
      const result = readAiReply(example);
      const draft = result.ok ? result.draft : undefined;

      expect([
        draft?.orientations.length,
        draft?.questions.length,
        draft?.axes.length,
        draft?.resultModules.length,
      ]).toEqual([2, 3, 1, 3]);
    });
  });
});
