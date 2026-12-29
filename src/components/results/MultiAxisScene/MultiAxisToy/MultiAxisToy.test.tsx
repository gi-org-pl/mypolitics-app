import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MultiAxisToy } from "./MultiAxisToy";

const createAxis = (start: string, end: string) => ({
  id: start,
  label: start,
  start: { orientation: createOrientation(start, start) },
  end: { orientation: createOrientation(end, end) },
});

describe("<MultiAxisToy />", () => {
  describe("given several axes", () => {
    it("draws each of them with its own percents", () => {
      renderWithI18n(
        <MultiAxisToy
          axes={[
            createAxis("Autobus", "Samochód"),
            createAxis("Parki", "Parkingi"),
          ]}
          values={[
            { start: 60, end: 20 },
            { start: 10, end: 30 },
          ]}
          marker={false}
          listRef={null}
        />,
      );

      expect(
        screen.getAllByRole("img").map((bar) => bar.getAttribute("aria-label")),
      ).toEqual(["Autobus: 60%, Samochód: 20%", "Parki: 10%, Parkingi: 30%"]);
    });
  });
});
