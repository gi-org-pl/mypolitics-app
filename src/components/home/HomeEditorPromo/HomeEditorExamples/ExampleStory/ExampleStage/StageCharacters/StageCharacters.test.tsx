import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { StageCharacters } from "./StageCharacters";

describe("<StageCharacters />", () => {
  it("gives every character a field with the name and the colour", () => {
    render(
      <StageCharacters
        orientations={[
          createOrientation("a", "Wokulski", { color: "#B5523B" }),
          createOrientation("b", "Rzecki", { color: "#3F78C1" }),
        ]}
      />,
    );

    expect(screen.getAllByTestId("orientation-avatar")).toHaveLength(2);
    expect(
      screen
        .getByText("Rzecki")
        .parentElement?.style.getPropertyValue("--side"),
    ).toBe("#3F78C1");
  });
});
