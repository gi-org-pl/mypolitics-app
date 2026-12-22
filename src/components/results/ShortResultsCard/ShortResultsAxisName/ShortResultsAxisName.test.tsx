import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ShortResultsAxisName } from "./ShortResultsAxisName";

const getText = (props: Parameters<typeof ShortResultsAxisName>[0]) =>
  renderWithI18n(<ShortResultsAxisName {...props} />).container.textContent;

describe("<ShortResultsAxisName />", () => {
  it("says what the bar measures, then who leads it", () => {
    expect(getText({ name: "Ustrój", leadName: "Demokracja" })).toBe(
      "Ustrój— Demokracja",
    );
  });

  it("says that nobody leads when the sides are equal", () => {
    expect(getText({ name: "Ustrój", leadName: "", isTied: true })).toBe(
      "Ustrój— Brak dopasowania",
    );
  });

  it("says the name alone when the quiz has no word for the lead", () => {
    expect(getText({ name: "Ustrój", leadName: "" })).toBe("Ustrój");
  });

  it("says the lead alone, with no dash, on an axis without a name", () => {
    expect(getText({ name: "", leadName: "Demokracja" })).toBe("Demokracja");
  });
});
