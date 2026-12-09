import { describe, expect, it } from "vitest";

import { AI_REPLY_MAX_LENGTH } from "@/constants/ai-authoring";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

import {
  createAiDocument,
  createTestIds,
  toReplyText,
} from "./aiReply.fixtures";
import { readAiReply } from "./readAiReply";

describe("readAiReply()", () => {
  describe("given a reply with the quiz in a code block among words", () => {
    it("answers the draft", () => {
      const result = readAiReply(
        toReplyText(createAiDocument()),
        createTestIds(),
      );

      expect(result.ok).toBe(true);
      expect(
        result.ok && readCopy(result.draft.copies, "title", "pl", "pl"),
      ).toBe("Jakie miasto chcesz?");
    });

    it("gives the draft new UUIDs by default", () => {
      const result = readAiReply(toReplyText(createAiDocument()));

      expect(result.ok && result.draft.id).toMatch(
        /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/,
      );
    });
  });

  describe("given the quiz pasted as bare JSON", () => {
    it("answers the draft", () => {
      expect(readAiReply(JSON.stringify(createAiDocument())).ok).toBe(true);
    });
  });

  describe("given nothing", () => {
    it("answers that the text is empty", () => {
      expect(readAiReply(" ")).toEqual({
        ok: false,
        problems: [{ code: "empty" }],
      });
    });
  });

  describe("given a text over the limit", () => {
    it("answers that it is too large", () => {
      expect(readAiReply("x".repeat(AI_REPLY_MAX_LENGTH + 1))).toEqual({
        ok: false,
        problems: [{ code: "too-large" }],
      });
    });
  });

  describe("given words without a quiz", () => {
    it("answers that there is no JSON", () => {
      expect(readAiReply("Najpierw powiedz mi, o czym ma być quiz.")).toEqual({
        ok: false,
        problems: [{ code: "no-json" }],
      });
    });
  });

  describe("given malformed JSON", () => {
    it.each([
      ["a trailing comma", '{ "questions": [], }'],
      ["a comment", '{ "questions": [] // pytania\n}'],
      ["typographic quotes", "{ “questions”: [] }"],
      ["a cut reply", '```json\n{ "questions": [ { "copies": [] }, { "co'],
    ])("answers that it is not JSON: %s", (_, text) => {
      expect(readAiReply(text)).toEqual({
        ok: false,
        problems: [{ code: "not-json" }],
      });
    });
  });

  describe("given JSON of another shape", () => {
    it("answers that it is not a quiz", () => {
      expect(readAiReply('{ "name": "quiz", "items": [1, 2] }')).toEqual({
        ok: false,
        problems: [{ code: "not-a-quiz" }],
      });
    });
  });
});
