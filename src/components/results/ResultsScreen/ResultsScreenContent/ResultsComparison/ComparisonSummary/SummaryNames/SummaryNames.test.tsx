import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  liberal,
  linkedFriends,
  linkedTaker,
  oneFriend,
  toFriends,
} from "../ComparisonSummary.fixtures";
import { SummaryNames } from "./SummaryNames";

describe("<SummaryNames />", () => {
  describe("given one friend", () => {
    it("names the taker and the friend", () => {
      renderWithI18n(<SummaryNames others={oneFriend} />);

      expect(screen.getByTestId("summary-names")).toHaveTextContent(
        "Ty i Znajomy",
      );
    });

    it("lets the friend be renamed in place", () => {
      const onRename = vi.fn();

      renderWithI18n(<SummaryNames others={oneFriend} onRename={onRename} />);
      fireEvent.click(
        screen.getByRole("button", { name: "Zmień nazwę: Znajomy" }),
      );
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "Ola" },
      });
      fireEvent.submit(screen.getByRole("textbox"));

      expect(onRename).toHaveBeenCalledWith("friend", "Ola");
    });

    it("names the friend the same way while they can be renamed", () => {
      renderWithI18n(<SummaryNames others={oneFriend} onRename={vi.fn()} />);

      expect(screen.getByTestId("summary-names")).toHaveTextContent(
        "Ty i Znajomy",
      );
    });

    it("has no rename control when names are not changed here", () => {
      renderWithI18n(<SummaryNames others={oneFriend} />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given an orientation", () => {
    it("names it, and it cannot be renamed", () => {
      renderWithI18n(<SummaryNames others={liberal} onRename={vi.fn()} />);

      expect(screen.getByTestId("summary-names")).toHaveTextContent(
        "Ty i Liberał",
      );
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given a group", () => {
    it.each([
      [2, "Ty i 2 osoby"],
      [4, "Ty i 4 osoby"],
      [5, "Ty i 5 osób"],
    ])("counts %i others", (count, text) => {
      renderWithI18n(
        <SummaryNames others={toFriends(count)} onRename={vi.fn()} />,
      );

      expect(screen.getByTestId("summary-names")).toHaveTextContent(text);
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given the person of a link for the result of the page", () => {
    it("names that person in place of Ty", () => {
      renderWithI18n(
        <SummaryNames taker={linkedTaker} others={linkedFriends.slice(0, 1)} />,
      );

      expect(screen.getByTestId("summary-names")).toHaveTextContent(
        "Znajomy A i Znajomy B",
      );
    });
  });
});
