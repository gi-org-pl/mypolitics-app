import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveySavedNote } from "./SurveySavedNote";

describe("<SurveySavedNote />", () => {
  it.each([
    ["waiting", "Zapis w tej przeglądarce"],
    ["saved", "Zapisano w tej przeglądarce"],
    ["failed", "Brak zapisu w przeglądarce"],
  ] as const)(
    "given the status %s says it in words, without announcing it",
    (status, text) => {
      renderWithI18n(<SurveySavedNote status={status} isFresh={false} />);

      expect(screen.getByText(text)).toBeVisible();
      expect(screen.getByRole("status")).toBeEmptyDOMElement();
    },
  );

  it("announces the news", () => {
    renderWithI18n(
      <SurveySavedNote status="saved" isFresh announced="saved" />,
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      "Zapisano w tej przeglądarce",
    );
  });

  it.each([true, false])("given a fresh save %s marks it", (isFresh) => {
    renderWithI18n(<SurveySavedNote status="saved" isFresh={isFresh} />);

    expect(screen.getByTestId("survey-saved-mark")).toHaveAttribute(
      "data-fresh",
      String(isFresh),
    );
  });
});
