import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAuditQuizChange } from "./AdminAuditQuizChange";
import type { AdminAuditQuizChangeProps } from "./AdminAuditQuizChange.types";

const render = (props: AdminAuditQuizChangeProps) =>
  renderWithI18n(
    <MemoryRouter>
      <AdminAuditQuizChange {...props} />
    </MemoryRouter>,
  ).container;

describe("<AdminAuditQuizChange />", () => {
  describe.each([
    ["SURVEY_PUBLISHED", "Opublikowano quiz „Kompas wartości 2026”"],
    [
      "SURVEY_SENT_BACK_FOR_FIXES",
      "Odesłano do poprawy quiz „Kompas wartości 2026”",
    ],
    ["SURVEY_REJECTED", "Odrzucono quiz „Kompas wartości 2026”"],
    ["SURVEY_REMOVED", "Usunięto z publikacji quiz „Kompas wartości 2026”"],
    [
      "SURVEY_REPLACED_BY_NEWER_VERSION",
      "Nowsza wersja zastąpiła quiz „Kompas wartości 2026”",
    ],
    ["OWNER_ASSIGNED", "Przypisano quiz „Kompas wartości 2026”"],
  ] as const)("given %s on a named quiz", (action, text) => {
    it("names the quiz and leads to its review", () => {
      const container = render({
        action,
        surveyId: "s1",
        title: "Kompas wartości 2026",
      });

      expect(container.textContent).toBe(text);
      expect(
        screen
          .getByRole("link", { name: "Kompas wartości 2026" })
          .getAttribute("href"),
      ).toBe("/admin/quizzes/s1");
    });
  });

  describe.each([
    ["SURVEY_PUBLISHED", "Opublikowano quiz"],
    ["SURVEY_SENT_BACK_FOR_FIXES", "Odesłano do poprawy quiz"],
    ["SURVEY_REJECTED", "Odrzucono quiz"],
    ["SURVEY_REMOVED", "Usunięto z publikacji quiz"],
    ["SURVEY_REPLACED_BY_NEWER_VERSION", "Nowsza wersja zastąpiła quiz"],
    ["OWNER_ASSIGNED", "Przypisano quiz"],
  ] as const)("given %s on a quiz that could not be named", (action, text) => {
    it("says what happened without a link", () => {
      const container = render({ action, surveyId: "s1" });

      expect(container.textContent).toBe(text);
      expect(screen.queryByRole("link")).toBeNull();
    });
  });
});
