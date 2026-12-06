import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAuditRoleChange } from "./AdminAuditRoleChange";

describe("<AdminAuditRoleChange />", () => {
  describe("given the roles before and after", () => {
    it("names both, the widest first, with 'na' for a screen reader", () => {
      const { container } = renderWithI18n(
        <AdminAuditRoleChange
          roles={{ previous: ["CREATOR"], next: ["CREATOR", "ADMIN"] }}
        />,
      );

      expect(container.textContent).toBe(
        "Role z Google: Autor na Administrator, Autor",
      );
      expect(container.querySelector("[aria-hidden]")).not.toBeNull();
    });
  });

  describe("given no roles after", () => {
    it("says there are none", () => {
      const { container } = renderWithI18n(
        <AdminAuditRoleChange roles={{ previous: ["ADMIN"], next: [] }} />,
      );

      expect(container.textContent).toBe(
        "Role z Google: Administrator na brak",
      );
    });
  });

  describe("given roles the history could not tell", () => {
    it("says only that they changed", () => {
      const { container } = renderWithI18n(<AdminAuditRoleChange />);

      expect(container.textContent).toBe("Zmieniono role z Google");
    });
  });
});
