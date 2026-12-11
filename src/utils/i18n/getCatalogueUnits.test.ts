import { describe, expect, it } from "vitest";

import { getCatalogueUnits } from "./getCatalogueUnits";

const always = () => true;

describe("getCatalogueUnits()", () => {
  describe("given files of components, utils, constants and pages", () => {
    const files = [
      "src/components/editor/EditorStart/EditorStart.tsx",
      "src/components/editor/EditorStart/StartSummary/StartSummary.tsx",
      "src/components/shared/Header/Header.tsx",
      "src/utils/account/useFieldIssueText.ts",
      "src/constants/home.ts",
      "src/pages/admin.quizzes.$surveyId.tsx",
    ];

    it("makes a unit of each component folder, util folder and file", () => {
      expect(getCatalogueUnits(files, always)).toEqual([
        {
          name: "components/editor/EditorStart",
          sources: [
            { path: "src/components/editor/EditorStart", isDirectory: true },
          ],
        },
        {
          name: "components/shared/Header",
          sources: [
            { path: "src/components/shared/Header", isDirectory: true },
          ],
        },
        {
          name: "constants/home",
          sources: [{ path: "src/constants/home.ts", isDirectory: false }],
        },
        {
          name: "pages/admin.quizzes._surveyId",
          sources: [
            {
              path: "src/pages/admin.quizzes.$surveyId.tsx",
              isDirectory: false,
            },
          ],
        },
        {
          name: "utils/account",
          sources: [{ path: "src/utils/account", isDirectory: true }],
        },
      ]);
    });
  });

  describe("given a file and its test", () => {
    it("puts both into the unit of the file", () => {
      expect(
        getCatalogueUnits(
          ["src/pages/admin.test.tsx", "src/pages/admin.tsx"],
          always,
        ),
      ).toEqual([
        {
          name: "pages/admin",
          sources: [
            { path: "src/pages/admin.test.tsx", isDirectory: false },
            { path: "src/pages/admin.tsx", isDirectory: false },
          ],
        },
      ]);
    });
  });

  describe("given files outside the units", () => {
    it("makes no unit of them", () => {
      expect(
        getCatalogueUnits(
          [
            "src/root.tsx",
            "src/components/Loose.tsx",
            "src/services/api/client.ts",
            "e2e/home/home.spec.ts",
          ],
          always,
        ),
      ).toEqual([]);
    });
  });

  describe("given folders and files without texts", () => {
    it("leaves them out", () => {
      expect(
        getCatalogueUnits(
          [
            "src/components/home/HomeHero/HomeHero.tsx",
            "src/constants/paths.ts",
          ],
          () => false,
        ),
      ).toEqual([]);
    });
  });

  describe("given a folder with several files", () => {
    it("asks about its files only until one has texts", () => {
      const asked: string[] = [];

      getCatalogueUnits(
        [
          "src/components/quiz/QuizCard/QuizCard.constants.ts",
          "src/components/quiz/QuizCard/QuizCard.tsx",
          "src/components/quiz/QuizCard/QuizCard.types.ts",
        ],
        (file) => {
          asked.push(file);
          return file.endsWith(".tsx");
        },
      );

      expect(asked).toEqual([
        "src/components/quiz/QuizCard/QuizCard.constants.ts",
        "src/components/quiz/QuizCard/QuizCard.tsx",
      ]);
    });
  });

  describe("given names a catalogue file should not have", () => {
    it("replaces their other characters", () => {
      expect(
        getCatalogueUnits(
          ["src/pages/gdpr[.]pdf.tsx", "src/pages/$.tsx"],
          always,
        ).map(({ name }) => name),
      ).toEqual(["pages/_", "pages/gdpr_._pdf"]);
    });
  });
});
