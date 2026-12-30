import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LiveVersionMark } from "./LiveVersionMark";

describe("<LiveVersionMark />", () => {
  it("says the version is the current one", () => {
    renderWithI18n(<LiveVersionMark />);

    expect(screen.getByText("Aktualna")).toBeVisible();
  });
});
