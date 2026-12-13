import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { IconResults } from "./IconResults";

const renderResults = (icons: string[], search = "") =>
  renderWithI18n(
    <IconResults
      search={search}
      icons={icons}
      usedIcons={[]}
      onChoose={vi.fn()}
    />,
  );

describe("<IconResults />", () => {
  describe("given icons of several groups", () => {
    it("shows each group under its name, in a box that scrolls", () => {
      renderResults(["fa-landmark", "fa-coins", "fa-industry"]);

      const results = screen.getByRole("group", { name: "Ikony" });

      expect(results).toHaveClass("overflow-y-auto");
      expect(
        within(
          screen.getByRole("group", { name: "Gospodarka i praca" }),
        ).getAllByRole("button"),
      ).toHaveLength(2);
      expect(
        screen.getByRole("group", { name: "Polityka i państwo" }),
      ).toBeInTheDocument();
    });
  });

  describe("given icons of one group", () => {
    it("shows them without a group name", () => {
      renderResults(["fa-coins", "fa-industry"]);

      expect(
        screen.queryByRole("group", { name: "Gospodarka i praca" }),
      ).not.toBeInTheDocument();
      expect(screen.getAllByRole("button")).toHaveLength(2);
    });
  });

  describe("given none", () => {
    it("says that nothing matches the search", () => {
      renderResults([], " qwerty ");

      expect(
        screen.getByText("Żadna ikona nie pasuje do „qwerty”."),
      ).toBeInTheDocument();
    });
  });
});
