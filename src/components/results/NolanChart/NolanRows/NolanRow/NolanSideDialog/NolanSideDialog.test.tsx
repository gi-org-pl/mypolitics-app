import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { NolanPole } from "../../../NolanChart.types";
import { NolanSideDialog } from "./NolanSideDialog";
import type { NolanSideDialogProps } from "./NolanSideDialog.types";

const market = createOrientation("market", "Wolny rynek", {
  description: "Rynek reguluje się sam.",
});
const taxes = createOrientation("taxes", "Niskie podatki");
const property = createOrientation("property", "Własność prywatna");

const ONE: NolanPole = {
  entry: { orientation: market, value: 21 },
  members: [{ orientation: market, value: 21, pull: 21 }],
};

const SEVERAL: NolanPole = {
  entry: { orientation: market, value: 30 },
  members: [
    { orientation: market, value: 30, pull: 10 },
    { orientation: taxes, value: 45, pull: 15 },
    { orientation: property, value: 15, pull: 5 },
  ],
};

const renderDialog = (props: Partial<NolanSideDialogProps> = {}) => {
  const onClose = vi.fn();

  renderWithI18n(
    <NolanSideDialog
      axisName="gospodarczo"
      pole={ONE}
      side="end"
      direction="horizontal"
      isOpen
      onClose={onClose}
      {...props}
    />,
  );

  return { onClose };
};

const getRowNames = () =>
  within(screen.getByTestId("nolan-side-rows"))
    .getAllByRole("listitem")
    .map((row) => row.textContent);

describe("<NolanSideDialog />", () => {
  describe("given a side and its direction", () => {
    it.each([
      ["horizontal", "start", "Co przesuwa Cię w lewo"],
      ["horizontal", "end", "Co przesuwa Cię w prawo"],
      ["vertical", "start", "Co przesuwa Cię w dół"],
      ["vertical", "end", "Co przesuwa Cię w górę"],
    ] as const)(
      "names the %s %s dialog by where it moves the taker",
      (direction, side, name) => {
        renderDialog({ direction, side });

        expect(screen.getByRole("dialog", { name })).toBeInTheDocument();
      },
    );
  });

  describe("given a side with one orientation", () => {
    it("describes the side by its value and lists the orientation with its score and influence", () => {
      renderDialog();

      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        "Po tej stronie osi „gospodarczo” wynik to 21% możliwych punktów.",
      );
      expect(getRowNames()).toHaveLength(1);
      expect(screen.getByText("Wolny rynek")).toBeInTheDocument();
      expect(screen.getByTestId("ranked-row-badge")).toHaveTextContent(
        "Wpływ na oś: 21%",
      );
    });
  });

  describe("given a side with several orientations", () => {
    it("lists them all, the strongest influence first, each tagged with its influence on the axis", () => {
      renderDialog({ pole: SEVERAL });

      const rows = getRowNames();

      expect(rows).toHaveLength(3);
      expect(rows[0]).toContain("Niskie podatki");
      expect(rows[0]).toContain("Wpływ na oś: 15%");
      expect(rows[1]).toContain("Wolny rynek");
      expect(rows[2]).toContain("Własność prywatna");
      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        "Po tej stronie osi „gospodarczo” wynik to 30% możliwych punktów. Wpływ poszczególnych orientacji na oś sumuje się do tej liczby.",
      );
    });

    it("tags them so that the influences add up to the value it says", () => {
      renderDialog({
        pole: {
          entry: { orientation: market, value: 31 },
          members: [
            { orientation: market, value: 31, pull: 10.25 },
            { orientation: taxes, value: 31, pull: 10.375 },
            { orientation: property, value: 31, pull: 10.375 },
          ],
        },
      });

      expect(
        screen
          .getAllByTestId("ranked-row-badge")
          .map((badge) => badge.textContent),
      ).toEqual(["Wpływ na oś: 11%", "Wpływ na oś: 10%", "Wpływ na oś: 10%"]);
      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        /wynik to 31% możliwych punktów/,
      );
    });

    it("does not say they add up when an orientation that is not listed brought a part", () => {
      renderDialog({
        pole: { ...SEVERAL, entry: { orientation: market, value: 42 } },
      });

      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        "Po tej stronie osi „gospodarczo” wynik to 42% możliwych punktów.",
      );
    });

    it("draws each bar as the taker's own score in the orientation", () => {
      renderDialog({ pole: SEVERAL });

      const [first] = within(
        screen.getByTestId("nolan-side-rows"),
      ).getAllByRole("img");

      expect(first).toHaveAccessibleName("Niskie podatki: 45%");
    });
  });

  describe("given a side without a value", () => {
    it("says there is no result yet", () => {
      renderDialog({
        pole: {
          entry: { orientation: market },
          members: [{ orientation: market }],
        },
      });

      expect(screen.getByRole("dialog")).toHaveAccessibleDescription(
        "Po tej stronie osi „gospodarczo” nie ma jeszcze wyniku.",
      );
    });
  });

  describe("when the orientation of a row is pressed", () => {
    it("opens the card of that orientation", () => {
      renderDialog();

      fireEvent.click(
        screen.getByRole("button", { name: "Szczegóły: Wolny rynek" }),
      );

      expect(
        screen.getByRole("dialog", { name: "Wolny rynek" }),
      ).toBeInTheDocument();
    });
  });

  describe("when the close button is pressed", () => {
    it("closes the dialog", () => {
      const { onClose } = renderDialog();

      fireEvent.click(screen.getByRole("button", { name: "Zamknij okno" }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("is the only way out the dialog draws", () => {
      renderDialog();

      expect(
        screen.queryByRole("button", { name: "Zamknij" }),
      ).not.toBeInTheDocument();
    });
  });
});
