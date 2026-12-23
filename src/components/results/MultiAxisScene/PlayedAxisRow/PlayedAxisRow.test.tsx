import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PlayedAxisRow } from "./PlayedAxisRow";

const AXIS = {
  id: "transport",
  label: "Transport",
  start: { orientation: createOrientation("bus", "Autobus") },
  end: { orientation: createOrientation("car", "Samochód") },
};

const drawRow = (title?: string, end = 20) =>
  renderWithI18n(
    <PlayedAxisRow
      axis={{ ...AXIS, title }}
      values={{ start: 60, end }}
      marker={50}
    />,
  );

describe("<PlayedAxisRow />", () => {
  describe("given an axis of a named group", () => {
    it("draws it under the name of the group and of the side that leads", () => {
      drawRow("Transport");

      expect(screen.getByRole("heading")).toHaveTextContent(
        /Transport.*Autobus/,
      );
      expect(
        screen.getByRole("img", { name: "Autobus: 60%, Samochód: 20%" }),
      ).toBeInTheDocument();
    });

    it("says that the sides are equal", () => {
      drawRow("Transport", 60);

      expect(screen.getByRole("heading")).toHaveTextContent(/Transport.*Remis/);
    });
  });

  describe("given an axis without a title", () => {
    it("draws the bar with its labels alone", () => {
      drawRow();

      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });
  });
});
