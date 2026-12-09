import { expect, test } from "@playwright/test";

import { startWithDecidedConsent } from "../consent/startWithDecidedConsent";
import { openPage } from "../layout/openPage";
import { PATH_VIEWPORTS, titleField } from "./editorPath";

startWithDecidedConsent();

const DRAFT_ADDRESS = /\/editor\/[\da-f-]{36}(\?|$)/;

const scale = (agree: string, disagree: string) =>
  (
    [
      ["Zdecydowanie się zgadzam", "agree_strongly", agree, 2],
      ["Zgadzam się", "agree", agree, 1],
      ["Nie zgadzam się", "disagree", disagree, 1],
      ["Zdecydowanie się nie zgadzam", "disagree_strongly", disagree, 2],
    ] as const
  ).map(([text, step, orientationId, weight]) => ({
    copies: [{ key: "text", value: text }],
    config: [{ key: "step", value: step }],
    effects: [{ orientationId, weight }],
  }));

// A quiz as an assistant writes it after the instruction: readable ids, no
// positions, words around the code block.
const QUIZ = {
  schemaVersion: 1,
  copies: [{ key: "title", value: "Miasto dla kogo?" }],
  orientations: [
    {
      id: "piesi",
      kind: "pole",
      copies: [{ key: "name", value: "Miasto pieszych" }],
      config: [{ key: "color", value: "#3E9B5B" }],
    },
    {
      id: "kierowcy",
      kind: "pole",
      copies: [{ key: "name", value: "Miasto kierowców" }],
      config: [{ key: "color", value: "#5C6BC0" }],
    },
  ],
  questions: [
    "Centrum miasta powinno być zamknięte dla samochodów w weekendy.",
    "Miasto powinno budować nowe parkingi w centrum.",
    "Tramwaj powinien mieć pierwszeństwo na każdym skrzyżowaniu.",
  ].map((text, index) => ({
    copies: [{ key: "text", value: text }],
    answers:
      index === 1 ? scale("kierowcy", "piesi") : scale("piesi", "kierowcy"),
  })),
  axes: [
    {
      id: "os",
      kind: "regular",
      sides: { start: ["piesi"], end: ["kierowcy"] },
      copies: [{ key: "name", value: "Transport" }],
    },
  ],
  resultModules: [
    { type: "header", orientationIds: ["piesi", "kierowcy"] },
    { type: "double_axis", axisIds: ["os"] },
  ],
};

const REPLY = `Gotowe! Oto Twój quiz:\n\n\`\`\`json\n${JSON.stringify(QUIZ, null, 2)}\n\`\`\`\n\nWklej go w edytorze.`;

for (const viewport of PATH_VIEWPORTS) {
  test.describe(`Feature: A quiz written with an AI assistant (${viewport.name})`, () => {
    test.use({ viewport });

    test("Scenario: An author pastes the assistant's reply and the draft opens", async ({
      page,
    }) => {
      await test.step("Given the start page of a new quiz", async () => {
        await openPage(page, "/editor/new");
      });

      await test.step("When the author starts with an AI assistant", async () => {
        await page.getByText("Z pomocą AI", { exact: true }).click();
        await expect(
          page.getByRole("button", { name: "Kopiuj polecenie" }),
        ).toBeVisible();
      });

      await test.step("And pastes the assistant's reply", async () => {
        await page
          .getByRole("textbox", { name: "Wklej odpowiedź AI" })
          .fill(REPLY);
      });

      await test.step("Then the preview shows the quiz and the summary counts it", async () => {
        await expect(
          page.getByRole("region", { name: "Podgląd quizu z odpowiedzi AI" }),
        ).toContainText("Miasto dla kogo?");
        await expect(
          page
            .getByRole("region", { name: "Nowy quiz dostanie" })
            .getByRole("definition"),
        ).toHaveText(["3", "0", "2", "1", "2", "polski"]);
      });

      await test.step("When the author creates the draft", async () => {
        await page.getByRole("button", { name: "Utwórz szkic" }).click();
      });

      await test.step("Then the draft opens with the title and orientations of the reply", async () => {
        await expect(page).toHaveURL(DRAFT_ADDRESS);
        await expect(titleField(page)).toHaveValue("Miasto dla kogo?");
        const pool = page.getByRole("region", { name: "Orientacje" });
        await expect(pool.getByText("Miasto pieszych")).toBeVisible();
        await expect(pool.getByText("Miasto kierowców")).toBeVisible();
      });
    });
  });
}
