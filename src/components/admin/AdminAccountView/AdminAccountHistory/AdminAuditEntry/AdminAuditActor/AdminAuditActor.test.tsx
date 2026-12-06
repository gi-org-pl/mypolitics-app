import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAuditActor } from "./AdminAuditActor";

const render = (actorAccountId?: string) =>
  renderWithI18n(
    <MemoryRouter>
      <AdminAuditActor
        actorAccountId={actorAccountId}
        accountId="a1"
        names={{ a1: "Jan Kowalski", admin: "Ala Nowak" }}
      />
    </MemoryRouter>,
  ).container;

describe("<AdminAuditActor />", () => {
  describe("given a step done automatically", () => {
    it("says so", () => {
      expect(render().textContent).toBe("automatycznie");
    });
  });

  describe("given a step by another account", () => {
    it("names it and leads to it", () => {
      expect(render("admin").textContent).toBe("przez Ala Nowak");
      expect(
        screen.getByRole("link", { name: "Ala Nowak" }).getAttribute("href"),
      ).toBe("/admin/accounts/admin");
    });
  });

  describe("given a step by the account of the view", () => {
    it("names it without a link", () => {
      expect(render("a1").textContent).toBe("przez Jan Kowalski");
      expect(screen.queryByRole("link")).toBeNull();
    });
  });

  describe("given an account whose name could not be read", () => {
    it("calls it an admin, still leading to it", () => {
      expect(render("gone").textContent).toBe("przez administratora");
      expect(screen.getByRole("link").getAttribute("href")).toBe(
        "/admin/accounts/gone",
      );
    });
  });
});
