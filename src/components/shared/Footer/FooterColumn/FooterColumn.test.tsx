import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { FooterItem } from "../Footer.types";
import { FooterColumn } from "./FooterColumn";

const HEADING = { id: "test.heading", message: "Dokumenty" };
const TERMS = {
  key: "terms",
  label: { id: "test.terms", message: "Regulamin" },
  href: "/terms",
};
const PRIVACY = {
  key: "privacy",
  label: { id: "test.privacy", message: "Prywatność" },
  href: "/privacy",
};

const renderColumn = (items: FooterItem[]) =>
  renderWithI18n(
    <MemoryRouter>
      <FooterColumn heading={HEADING} items={items} />
    </MemoryRouter>,
  );

describe("<FooterColumn />", () => {
  describe("given links", () => {
    it("lists them in their order under the heading", () => {
      renderColumn([TERMS, PRIVACY]);

      expect(
        screen.getByRole("heading", { level: 2, name: "Dokumenty" }),
      ).toBeInTheDocument();
      expect(
        within(screen.getByRole("list"))
          .getAllByRole("listitem")
          .map((item) => item.textContent),
      ).toEqual(["Regulamin", "Prywatność"]);
    });
  });

  describe("given a control that has nothing to offer", () => {
    it("leaves no empty line for it", () => {
      renderColumn([TERMS, { key: "nothing", Control: () => null }]);

      const [, empty] = within(screen.getByRole("list")).getAllByRole(
        "listitem",
      );

      expect(empty).toBeEmptyDOMElement();
      expect(empty).toHaveClass("empty:hidden");
    });
  });
});
