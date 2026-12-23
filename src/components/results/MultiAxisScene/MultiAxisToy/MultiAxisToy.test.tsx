import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MultiAxisToy } from "./MultiAxisToy";

const AXIS = {
  id: "transport",
  label: "Transport",
  start: { orientation: createOrientation("bus", "Autobus") },
  end: { orientation: createOrientation("car", "Samochód") },
};

const drawToy = (title?: string) =>
  renderWithI18n(
    <MultiAxisToy
      axes={[{ ...AXIS, title }]}
      values={[{ start: 60, end: 20 }]}
      marker={50}
      listRef={null}
    />,
  );

describe("<MultiAxisToy />", () => {
  describe("given an axis of a named group", () => {
    it("draws it under the name of the group and of the side that leads", () => {
      drawToy("Transport");

      expect(screen.getByRole("heading")).toHaveTextContent(
        /Transport.*Autobus/,
      );
      expect(
        screen.getByRole("img", { name: "Autobus: 60%, Samochód: 20%" }),
      ).toBeInTheDocument();
    });
  });

  describe("given an axis without a title", () => {
    it("draws the bar with its labels alone", () => {
      drawToy();

      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });
  });
});
