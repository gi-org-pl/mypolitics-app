import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PersonKind } from "@/types/comparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { toFriends } from "../ComparisonSummary.fixtures";
import { SummaryPeople } from "./SummaryPeople";

const taker = { id: "taker", kind: PersonKind.Taker, name: "Ty" };

describe("<SummaryPeople />", () => {
  describe("given the people of a comparison", () => {
    it("draws each of them in the order given, as a list", () => {
      renderWithI18n(
        <SummaryPeople people={[taker, ...toFriends(2)]} size="small" />,
      );

      expect(screen.getAllByRole("listitem")).toHaveLength(3);
      expect(
        screen
          .getAllByRole("img")
          .map((avatar) => avatar.getAttribute("aria-label")),
      ).toEqual(["Ty", "Znajomy A", "Znajomy B"]);
    });

    it("draws them at the size given", () => {
      renderWithI18n(<SummaryPeople people={[taker]} size="small" />);

      expect(screen.getByTestId("person-avatar")).toHaveClass("size-10");
    });
  });

  describe("given room for one more", () => {
    it("draws the place that adds a person, as large as a person", () => {
      const onAdd = vi.fn();

      renderWithI18n(
        <SummaryPeople people={[taker]} size="regular" onAdd={onAdd} />,
      );

      const place = screen.getByRole("button", { name: "Dodaj osobę" });

      expect(place).toHaveClass("size-12", "border-dashed");

      fireEvent.click(place);

      expect(onAdd).toHaveBeenCalledOnce();
    });

    it("overlaps the last person the way the people overlap each other", () => {
      renderWithI18n(
        <SummaryPeople people={[taker]} size="regular" onAdd={vi.fn()} />,
      );

      expect(screen.getByRole("list")).toHaveClass("-space-x-3");
      expect(screen.getByRole("button", { name: "Dodaj osobę" })).toHaveClass(
        "-ml-3",
      );
    });
  });

  describe("given no room for one more", () => {
    it("draws no place", () => {
      renderWithI18n(<SummaryPeople people={[taker]} size="regular" />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });
});
