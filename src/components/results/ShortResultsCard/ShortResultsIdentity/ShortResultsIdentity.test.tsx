import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ShortResultsIdentity } from "./ShortResultsIdentity";

const getIdentity = () => screen.getByTestId("short-results-identity");

describe("<ShortResultsIdentity />", () => {
  it("names the result with its confidence", () => {
    renderWithI18n(
      <ShortResultsIdentity
        size="row"
        result={{
          name: "Zielony postępowiec",
          confidence: 74.6,
          band: "partial",
        }}
      />,
    );

    expect(getIdentity()).toHaveTextContent("Zielony postępowiec");
    expect(getIdentity()).toHaveTextContent("75% pewności");
  });

  it("says that nothing matches, with no confidence", () => {
    renderWithI18n(<ShortResultsIdentity result={null} size="row" />);

    expect(getIdentity()).toHaveTextContent("Brak dopasowania");
    expect(getIdentity()).not.toHaveTextContent("%");
  });
});
