import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ContributionsDialog } from "./ContributionsDialog";
import {
  NOTHING_MOVED,
  RESULT_CONTRIBUTIONS,
} from "./ContributionsDialog.fixtures";
import type { ContributionsDialogProps } from "./ContributionsDialog.types";

const renderDialog = (props: Partial<ContributionsDialogProps> = {}) => {
  const onClose = vi.fn();

  renderWithI18n(
    <ContributionsDialog
      contributions={RESULT_CONTRIBUTIONS}
      horizontalName="gospodarczo"
      verticalName="światopoglądowo"
      isOpen
      onClose={onClose}
      {...props}
    />,
  );

  return { onClose };
};

describe("<ContributionsDialog />", () => {
  describe("given it is open", () => {
    it("renders a dialog named after what it explains", () => {
      renderDialog();

      expect(
        screen.getByRole("dialog", { name: "Jak doszedłeś do wyniku" }),
      ).toBeInTheDocument();
    });

    it("shows the zoomed map and a line per category that moved the position", () => {
      renderDialog();

      expect(screen.getByTestId("contributions-map")).toBeInTheDocument();
      expect(screen.getAllByTestId("contributions-stop")).toHaveLength(2);
    });

    it("lists the answers that moved the taker most, under the name of each axis", () => {
      renderDialog();

      expect(
        screen.getByRole("heading", {
          name: "Odpowiedzi, które przesunęły Cię najbardziej",
        }),
      ).toBeInTheDocument();
      expect(screen.getByText("Gospodarczo")).toBeInTheDocument();
      expect(screen.getByText("Światopoglądowo")).toBeInTheDocument();
      expect(screen.getAllByTestId("contributions-answer")).toHaveLength(6);
    });

    it("says how many more answers moved an axis as much as the last one listed", () => {
      renderDialog();

      expect(
        screen.getByText("i jeszcze 1 odpowiedź o tej samej sile"),
      ).toBeInTheDocument();
    });

    it("closes with its button", () => {
      const { onClose } = renderDialog();

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(onClose).toHaveBeenCalled();
    });
  });

  describe("for assistive technology", () => {
    it("describes the map by its arrows, in order", () => {
      renderDialog();

      expect(
        screen.getByRole("img", {
          name: "1. Światopogląd: lekko w prawo i wyraźnie w dół. 2. Gospodarka: wyraźnie w lewo i lekko w dół.",
        }),
      ).toBeInTheDocument();
    });

    it("lists the answers of each axis under a heading of the axis", () => {
      renderDialog();

      expect(
        screen.getByRole("heading", { level: 4, name: "Gospodarczo" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 4, name: "Światopoglądowo" }),
      ).toBeInTheDocument();

      const lists = screen.getAllByRole("list");

      expect(lists).toHaveLength(2);
      for (const list of lists) {
        expect(within(list).getAllByRole("listitem")).toHaveLength(3);
      }
    });

    it("says that nothing moved the position when no arrow is drawn", () => {
      renderDialog({ contributions: NOTHING_MOVED });

      expect(
        screen.getByRole("img", {
          name: "Odpowiedzi prawie nie przesunęły pozycji.",
        }),
      ).toBeInTheDocument();
    });
  });

  describe("given a result whose answers moved nothing", () => {
    it("lists the categories without arrows and no answers", () => {
      renderDialog({ contributions: NOTHING_MOVED });

      expect(screen.queryAllByTestId("contributions-stop")).toHaveLength(0);
      expect(
        screen.getByText(
          "Światopogląd, Ustrój, Gospodarka, Polityka zagraniczna: prawie bez wpływu.",
        ),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("heading", {
          name: "Odpowiedzi, które przesunęły Cię najbardziej",
        }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given it is closed", () => {
    it("renders no dialog", () => {
      renderDialog({ isOpen: false });

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
