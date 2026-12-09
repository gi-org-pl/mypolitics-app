import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { toFriends } from "../ComparisonSummary.fixtures";
import { SummaryFriends } from "./SummaryFriends";

const renderFriends = () => {
  const handlers = { onRename: vi.fn(), onRemove: vi.fn() };

  renderWithI18n(<SummaryFriends friends={toFriends(3)} {...handlers} />);

  return handlers;
};

describe("<SummaryFriends />", () => {
  describe("given the friends of a group", () => {
    it("lists each of them, in the order given", () => {
      renderFriends();

      expect(
        screen.getByRole("list", { name: "Znajomi w porównaniu" }),
      ).toBeVisible();
      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent),
      ).toEqual(["Znajomy A", "Znajomy B", "Znajomy C"]);
    });

    it("tells which friend is renamed or taken out", () => {
      const { onRename, onRemove } = renderFriends();

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń z porównania: Znajomy A" }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Zmień nazwę: Znajomy B" }),
      );
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "Ola" },
      });
      fireEvent.submit(screen.getByRole("textbox"));

      expect(onRemove).toHaveBeenCalledWith("friend-A");
      expect(onRename).toHaveBeenCalledWith("friend-B", "Ola");
    });
  });
});
