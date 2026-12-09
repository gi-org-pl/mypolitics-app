import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { toFriends } from "../../ComparisonSummary.fixtures";
import { FriendRow } from "./FriendRow";

const [friend] = toFriends(1);

const renderRow = () => {
  const handlers = { onRename: vi.fn(), onRemove: vi.fn() };

  renderWithI18n(
    <ul>
      <FriendRow friend={friend} {...handlers} />
    </ul>,
  );

  return handlers;
};

describe("<FriendRow />", () => {
  describe("given a friend", () => {
    it("draws their icon in their tint, at the size of a list, and their name", () => {
      renderRow();

      expect(screen.getByRole("img", { name: "Znajomy A" })).toHaveClass(
        "size-6",
      );
      expect(screen.getByText("Znajomy A")).toBeVisible();
    });
  });

  describe("when the friend is taken out", () => {
    it("says so", () => {
      const { onRemove } = renderRow();

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń z porównania: Znajomy A" }),
      );

      expect(onRemove).toHaveBeenCalledOnce();
    });
  });

  describe("when the friend is renamed", () => {
    it("hands the new name over", () => {
      const { onRename } = renderRow();

      fireEvent.click(
        screen.getByRole("button", { name: "Zmień nazwę: Znajomy A" }),
      );
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "Ola" },
      });
      fireEvent.submit(screen.getByRole("textbox"));

      expect(onRename).toHaveBeenCalledWith("Ola");
    });
  });
});
