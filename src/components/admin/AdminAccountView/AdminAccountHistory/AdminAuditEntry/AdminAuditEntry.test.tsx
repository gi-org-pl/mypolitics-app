import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { AccountAuditEntry } from "@/types/admin";
import { toDateTime } from "@/utils/date/toDateTime";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAuditEntry } from "./AdminAuditEntry";

const CREATED_AT = "2026-12-05T13:03:00.000Z";

const entry = (fields: Partial<AccountAuditEntry>): AccountAuditEntry => ({
  id: "e1",
  action: "SUSPENDED",
  actorAccountId: "admin",
  targetAccountId: "a1",
  reason: "Spam w tytułach quizów.",
  createdAt: CREATED_AT,
  ...fields,
});

const render = (fields: Partial<AccountAuditEntry>) =>
  renderWithI18n(
    <MemoryRouter>
      <ul>
        <AdminAuditEntry
          entry={entry(fields)}
          accountId="a1"
          names={{ a1: "Jan Kowalski", admin: "Ala Nowak" }}
          titles={{}}
        />
      </ul>
    </MemoryRouter>,
  );

describe("<AdminAuditEntry />", () => {
  describe("given the account of the view suspended by an admin", () => {
    it("says what, by whom, when and why", () => {
      render({});

      const item = screen.getByRole("listitem");

      expect(item.textContent).toContain("Zawieszono");
      expect(item.textContent).toContain(
        `przez Ala Nowak · ${toDateTime(CREATED_AT, "pl")}`,
      );
      expect(item.textContent).toContain("Powód: Spam w tytułach quizów.");
      expect(item.querySelector("time")?.getAttribute("datetime")).toBe(
        CREATED_AT,
      );
    });
  });

  describe("given another account suspended by the account of the view", () => {
    it("names that account and leads to it", () => {
      render({
        actorAccountId: "a1",
        targetAccountId: "other",
      });

      expect(screen.getByRole("listitem").textContent).toContain(
        "Zawieszono: inne konto",
      );
      expect(
        screen.getByRole("link", { name: "inne konto" }).getAttribute("href"),
      ).toBe("/admin/accounts/other");
      expect(screen.getByRole("listitem").textContent).toContain(
        "przez Jan Kowalski",
      );
    });
  });

  describe("given roles from Google", () => {
    it("says they came automatically, without the reason of the API", () => {
      render({
        action: "ROLES_CHANGED",
        actorAccountId: undefined,
        reason: "Google Workspace groups",
        roles: { previous: ["CREATOR"], next: ["CREATOR", "ADMIN"] },
      });

      const text = screen.getByRole("listitem").textContent;

      expect(text).toContain("automatycznie");
      expect(text).not.toContain("Google Workspace groups");
    });
  });
});
