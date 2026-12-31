import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FOOTER_ITEM_CLASS_NAME } from "@/constants/layout";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { FooterItem } from "../../Footer.types";
import { FooterColumnItem } from "./FooterColumnItem";

const LABEL = { id: "test.label", message: "Regulamin" };

const renderItem = (item: FooterItem) =>
  renderWithI18n(
    <MemoryRouter>
      <FooterColumnItem item={item} />
    </MemoryRouter>,
  );

describe("<FooterColumnItem />", () => {
  describe("given a page of the app", () => {
    it("links to it in the same tab", () => {
      renderItem({ key: "terms", label: LABEL, href: "/terms" });

      const link = screen.getByRole("link", { name: "Regulamin" });

      expect(link).toHaveAttribute("href", "/terms");
      expect(link).not.toHaveAttribute("target");
      expect(link).not.toHaveAttribute("rel");
    });

    it("has the size of an item of the footer and the shared focus outline", () => {
      renderItem({ key: "terms", label: LABEL, href: "/terms" });

      expect(screen.getByRole("link")).toHaveClass(
        ...FOOTER_ITEM_CLASS_NAME.split(" "),
        ...FOCUS_CLASS_NAME.split(" "),
      );
    });
  });

  describe("given a page outside the app", () => {
    it("opens it in a new tab without access to the opener", () => {
      renderItem({
        key: "data",
        label: LABEL,
        href: "https://example.org",
        external: true,
      });

      const link = screen.getByRole("link");

      expect(link).toHaveAttribute("href", "https://example.org");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  describe("given a control", () => {
    it("renders it in the place of a link", () => {
      renderItem({
        key: "control",
        Control: () => <button type="button">Zmień</button>,
      });

      expect(screen.getByRole("button", { name: "Zmień" })).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });
});
