import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { liberal, oneFriend, toFriends } from "../ComparisonSummary.fixtures";
import { SummaryNames } from "./SummaryNames";

describe("<SummaryNames />", () => {
  describe("given one friend", () => {
    it("names the taker and the friend", () => {
      renderWithI18n(<SummaryNames others={oneFriend} />);

      expect(screen.getByRole("paragraph")).toHaveTextContent("Ty i Znajomy");
    });

    it("lets the friend be renamed with the control beside the name", () => {
      const onRename = vi.fn();

      renderWithI18n(<SummaryNames others={oneFriend} onRename={onRename} />);
      fireEvent.click(
        screen.getByRole("button", { name: "Zmień nazwę: Znajomy" }),
      );

      expect(onRename).toHaveBeenCalledWith("friend");
    });

    it("has no rename control when names are not changed here", () => {
      renderWithI18n(<SummaryNames others={oneFriend} />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given an orientation", () => {
    it("names it, and it cannot be renamed", () => {
      renderWithI18n(<SummaryNames others={liberal} onRename={vi.fn()} />);

      expect(screen.getByRole("paragraph")).toHaveTextContent("Ty i Liberał");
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

      expect(screen.getByRole("paragraph")).toHaveTextContent(text);
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });
});
