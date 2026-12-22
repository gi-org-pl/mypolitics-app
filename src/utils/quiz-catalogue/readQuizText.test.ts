import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";

import { readQuizText } from "./readQuizText";

describe("readQuizText()", () => {
  describe("given a text of the API", () => {
    it("gives it as it is, whatever it looks like", () => {
      expect(readQuizText("Quiz {name} #1", i18n)).toBe("Quiz {name} #1");
    });
  });

  describe("given a message of the app", () => {
    it("translates it", () => {
      expect(readQuizText(createMessage("Filozoficzny"), i18n)).toBe(
        "Filozoficzny",
      );
    });
  });
});
