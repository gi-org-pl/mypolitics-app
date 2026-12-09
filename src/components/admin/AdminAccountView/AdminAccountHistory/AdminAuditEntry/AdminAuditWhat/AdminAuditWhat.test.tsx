import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { AccountAuditEntry } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAuditWhat } from "./AdminAuditWhat";

const entry = (fields: Partial<AccountAuditEntry>): AccountAuditEntry => ({
  id: "e1",
  actorAccountId: "admin",
  targetAccountId: "a1",
  reason: "Powód.",
  createdAt: "2026-12-05T13:03:00.000Z",
  ...fields,
});

const render = (fields: Partial<AccountAuditEntry>) =>
  renderWithI18n(
    <MemoryRouter>
      <AdminAuditWhat
        entry={entry(fields)}
        titles={{ s1: "Kompas wartości 2026" }}
      />
    </MemoryRouter>,
  ).container;

describe("<AdminAuditWhat />", () => {
  it.each([
    ["SUSPENDED", "Zawieszono"],
    ["REINSTATED", "Przywrócono"],
    ["MFA_RESET", "Wyłączono logowanie dwuetapowe"],
  ] as const)("names the account step %s", (action, text) => {
    expect(render({ action }).textContent).toBe(text);
  });

  describe("given roles from Google", () => {
    it("names the roles before and after", () => {
      expect(
        render({
          action: "ROLES_CHANGED",
          roles: { previous: ["CREATOR"], next: ["CREATOR", "REVIEWER"] },
        }).textContent,
      ).toBe("Role z Google: Autor na Recenzent, Autor");
    });
  });

  describe("given a step on a quiz", () => {
    it("names the quiz by its title, leading to it", () => {
      expect(
        render({ action: "SURVEY_PUBLISHED", surveyId: "s1" }).textContent,
      ).toBe("Opublikowano quiz „Kompas wartości 2026”");
      expect(screen.getByRole("link").getAttribute("href")).toBe(
        "/admin/quizzes/s1",
      );
    });
  });

  describe("given a step on a quiz without its id", () => {
    it("names no quiz", () => {
      expect(render({ action: "OWNER_ASSIGNED" }).textContent).toBe(
        "Przypisano quiz",
      );
    });
  });

  describe("given an action the app does not know yet", () => {
    it("says it is a change of another kind", () => {
      expect(render({ action: undefined }).textContent).toBe("Inna zmiana");
    });
  });
});
