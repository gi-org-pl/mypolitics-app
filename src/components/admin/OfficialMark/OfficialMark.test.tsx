import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OfficialMark } from "./OfficialMark";

describe("<OfficialMark />", () => {
  it("is a sign with a name and a tooltip", () => {
    renderWithI18n(<OfficialMark />);

    expect(screen.getByRole("img", { name: "Oficjalny quiz" })).toHaveAttribute(
      "title",
      "Oficjalny quiz",
    );
  });
});
