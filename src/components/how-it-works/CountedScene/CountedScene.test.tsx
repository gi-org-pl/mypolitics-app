import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CountedScene } from "./CountedScene";

const getItems = (name: string) =>
  [...screen.getByRole("list", { name }).children].map(
    ({ textContent }) => textContent,
  );

describe("<CountedScene />", () => {
  it("lists what goes into the calculation and what does not", () => {
    renderWithI18n(<CountedScene />);

    expect(getItems("Liczy się")).toEqual(["Odpowiedzi", "Ważne tematy"]);
    expect(getItems("Nie liczy się")).toEqual([
      "Wiek",
      "Wykształcenie",
      "Płeć",
      "Miejscowość",
      "Konto",
      "Cudze wyniki",
    ]);
  });
});
