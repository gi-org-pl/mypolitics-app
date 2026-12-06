import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ComparisonSummary } from "./ComparisonSummary";
import {
  coveredCounts,
  liberal,
  linkedFriends,
  linkedTaker,
  oneFriend,
  pairCounts,
  toFriends,
} from "./ComparisonSummary.fixtures";
import type { ComparisonSummaryProps } from "./ComparisonSummary.types";

const renderSummary = (props: Partial<ComparisonSummaryProps> = {}) => {
  const handlers = {
    onAdd: vi.fn(),
    onRename: vi.fn(),
    onRemove: vi.fn(),
    onSaveLink: vi.fn(),
    onEnd: vi.fn(),
  };

  renderWithI18n(
    <ComparisonSummary
      mode={ComparisonMode.Friend}
      others={oneFriend}
      score={67}
      counts={pairCounts}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

const getSummary = () =>
  within(screen.getByRole("region", { name: "Zgodność" }));

describe("<ComparisonSummary />", () => {
  describe("given the taker and one friend", () => {
    it("draws the taker first, then the friend, and the place for one more", () => {
      renderSummary();

      expect(
        getSummary()
          .getAllByRole("img")
          .map((avatar) => avatar.getAttribute("aria-label")),
      ).toEqual(["Ty", "Znajomy"]);
      expect(
        getSummary().getByRole("button", { name: "Dodaj osobę" }),
      ).toBeVisible();
    });

    it("names the two, says the score in a sentence and splits the questions", () => {
      renderSummary();

      expect(getSummary().getByText("Zgadzacie się w 67%")).toBeVisible();
      expect(getSummary().getByText("24 takie same odpowiedzi")).toBeVisible();
      expect(getSummary().getByText("12 różnych")).toBeVisible();
      expect(getSummary().getByText("6 bez odpowiedzi")).toBeVisible();
    });

    it("draws the people at the regular size", () => {
      renderSummary();

      expect(screen.getAllByTestId("person-avatar")[0]).toHaveClass("size-12");
    });

    it("passes the actions on", () => {
      const { onAdd, onRename, onSaveLink, onEnd } = renderSummary();

      fireEvent.click(screen.getByRole("button", { name: "Dodaj osobę" }));
      fireEvent.click(
        screen.getByRole("button", { name: "Zmień nazwę: Znajomy" }),
      );
      fireEvent.change(
        screen.getByRole("textbox", { name: "Nazwa: Znajomy" }),
        {
          target: { value: "Ola" },
        },
      );
      fireEvent.click(screen.getByRole("button", { name: "Zapisz nazwę" }));
      fireEvent.click(screen.getByRole("button", { name: "Zapisz jako link" }));
      fireEvent.click(
        screen.getByRole("button", { name: "Cofnij porównanie" }),
      );

      expect(onAdd).toHaveBeenCalledOnce();
      expect(onRename).toHaveBeenCalledWith("friend", "Ola");
      expect(onSaveLink).toHaveBeenCalledOnce();
      expect(onEnd).toHaveBeenCalledOnce();
    });
  });

  describe("given a group", () => {
    it("counts the others, draws everyone small, and has no split", () => {
      renderSummary({ others: toFriends(3), score: 52 });

      // The four people over each other, and the three friends of the list.
      expect(getSummary().getAllByRole("img")).toHaveLength(7);
      expect(screen.getAllByTestId("person-avatar")[0]).toHaveClass("size-10");
      expect(getSummary().getByText("i 3 osoby")).toBeVisible();
      expect(getSummary().getByText("Zgadzacie się w 52%")).toBeVisible();
      expect(screen.queryByText(/takich samych/)).not.toBeInTheDocument();
    });

    it("lists the friends by name, to rename them or take them out", () => {
      const { onRename, onRemove } = renderSummary({ others: toFriends(3) });
      const list = within(
        screen.getByRole("list", { name: "Znajomi w porównaniu" }),
      );

      expect(list.getAllByRole("listitem")).toHaveLength(3);

      fireEvent.click(
        list.getByRole("button", { name: "Usuń z porównania: Znajomy B" }),
      );
      fireEvent.click(
        list.getByRole("button", { name: "Zmień nazwę: Znajomy C" }),
      );
      fireEvent.change(list.getByRole("textbox"), { target: { value: "Ola" } });
      fireEvent.click(list.getByRole("button", { name: "Zapisz nazwę" }));

      expect(onRemove).toHaveBeenCalledWith("friend-B");
      expect(onRename).toHaveBeenCalledWith("friend-C", "Ola");
    });

    it("lists nobody when friends are not managed here", () => {
      renderSummary({ others: toFriends(3), onRemove: undefined });

      expect(
        screen.queryByRole("list", { name: "Znajomi w porównaniu" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a group with no place for one more", () => {
    it("draws no place to add a person", () => {
      renderSummary({ others: toFriends(5), onAdd: undefined });

      expect(
        screen.queryByRole("button", { name: "Dodaj osobę" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given an orientation", () => {
    it("says the score to the taker and how many questions it answers, with no split and no link", () => {
      renderSummary({
        mode: ComparisonMode.Orientation,
        others: liberal,
        score: 51,
        counts: coveredCounts,
        onSaveLink: undefined,
      });

      expect(getSummary().getByText("Liberał")).toBeVisible();
      expect(getSummary().getByText("Zgadzasz się w 51%")).toBeVisible();
      expect(
        getSummary().getByText("Odpowiedzi na 90 z 102 pytań"),
      ).toBeVisible();
      expect(screen.queryByText(/takich samych/)).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Zapisz jako link" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: /Zmień nazwę/ }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a copied link", () => {
    it("says so in place of the control", () => {
      renderSummary({ isLinkCopied: true });

      expect(
        screen.getByRole("button", { name: "Link skopiowany" }),
      ).toBeVisible();
    });
  });

  describe("given a link opened by someone who is not in it", () => {
    it("draws and names the result of the page as its person, not as Ty", () => {
      renderSummary({ taker: linkedTaker, others: linkedFriends });

      expect(getSummary().getByTestId("summary-names")).toHaveTextContent(
        "Znajomy A i 2 osoby",
      );
      expect(getSummary().getByText("Zgadzają się w 67%")).toBeVisible();
      expect(
        getSummary()
          .getAllByTestId("person-avatar")
          .slice(0, 3)
          .map((avatar) => avatar.getAttribute("aria-label")),
      ).toEqual(["Znajomy A", "Znajomy B", "Znajomy C"]);
    });
  });
});
