import { describe, expect, it } from "vitest";

import type { EduScenario } from "@/types/edu";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { createMessage } from "@/utils/vitest/createMessage";

import { toEduScenarioCards } from "./toEduScenarioCards";

const SCENARIO: EduScenario = {
  id: "eu",
  title: createMessage("Unia Europejska w praktyce"),
  topic: createMessage("Polska w Europie"),
  audience: createMessage("Liceum i technikum"),
  minutes: 45,
  quizSlug: "europa",
  scenarioFileId: "scenario-eu",
  worksheetFileId: "worksheet-eu",
};

describe("toEduScenarioCards", () => {
  describe("given a published quiz and both files uploaded", () => {
    it("joins the quiz's card and both addresses", () => {
      const europe = createCatalogueQuiz({ slug: "europa" });

      expect(
        toEduScenarioCards(
          [SCENARIO],
          [europe],
          [
            {
              id: "scenario-eu",
              name: createMessage("S"),
              format: "PDF",
              url: "https://x/s.pdf",
            },
            {
              id: "worksheet-eu",
              name: createMessage("K"),
              format: "PDF",
              url: "https://x/k.pdf",
            },
          ],
        ),
      ).toEqual([
        {
          scenario: SCENARIO,
          quiz: europe,
          scenarioUrl: "https://x/s.pdf",
          worksheetUrl: "https://x/k.pdf",
        },
      ]);
    });
  });

  describe("given nothing published yet", () => {
    it("keeps the scenario alone", () => {
      expect(toEduScenarioCards([SCENARIO], [], [])).toEqual([
        {
          scenario: SCENARIO,
          quiz: undefined,
          scenarioUrl: undefined,
          worksheetUrl: undefined,
        },
      ]);
    });
  });
});
