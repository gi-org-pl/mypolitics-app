import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { FRIEND_ID, TAKER_ID } from "../ResultsComparison.fixtures";
import { FriendRefusal } from "../ResultsComparison.types";
import { FriendEntry } from "./FriendEntry";
import type { FriendEntryProps } from "./FriendEntry.types";

const renderEntry = (entry: FriendEntryProps["entry"] = { friendId: "" }) => {
  const handlers = { onFriendIdChange: vi.fn(), onClose: vi.fn() };

  renderWithI18n(
    <FriendEntry resultId={TAKER_ID} entry={entry} {...handlers} />,
  );

  return handlers;
};

const getEntry = () =>
  within(screen.getByRole("region", { name: "Dodaj znajomego" }));

describe("<FriendEntry />", () => {
  describe("given an empty entry", () => {
    it("shows the taker's identifier to hand over and the field of the friend", () => {
      renderEntry();

      expect(getEntry().getByText(TAKER_ID)).toBeVisible();
      expect(
        getEntry().getByRole("textbox", {
          name: "Identyfikator wyników znajomego",
        }),
      ).toHaveValue("");
    });
  });

  describe("when the field changes", () => {
    it("hands the text over", () => {
      const { onFriendIdChange } = renderEntry();

      fireEvent.change(
        getEntry().getByRole("textbox", {
          name: "Identyfikator wyników znajomego",
        }),
        { target: { value: FRIEND_ID } },
      );

      expect(onFriendIdChange).toHaveBeenCalledWith(FRIEND_ID);
    });
  });

  describe("given a result already in the comparison", () => {
    it("says so under the field", () => {
      renderEntry({ friendId: FRIEND_ID, refusal: FriendRefusal.Added });

      expect(getEntry().getByRole("status")).toHaveTextContent(
        "Ten wynik jest już w porównaniu.",
      );
    });
  });

  describe("when it is closed", () => {
    it("says so", () => {
      const { onClose } = renderEntry();

      fireEvent.click(getEntry().getByRole("button", { name: "Anuluj" }));

      expect(onClose).toHaveBeenCalledOnce();
    });
  });
});
