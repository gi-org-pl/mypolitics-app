import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationScene } from "./OrientationScene";

const { orientations } = createHolidayExample().quiz;

describe("<OrientationScene />", () => {
  it("shows every orientation of the example quiz, by its type", () => {
    renderWithI18n(<OrientationScene orientations={orientations} />);

    expect(
      screen
        .getAllByRole("heading", { level: 3 })
        .map(({ textContent }) => textContent),
    ).toEqual(["Miejsca", "Wartości", "Postacie"]);
    expect(
      screen.getAllByRole("listitem").map(({ textContent }) => textContent),
    ).toEqual(orientations.map(({ name }) => name));
  });
});
