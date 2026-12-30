import { msg } from "@lingui/core/macro";
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StageCompass } from "./StageCompass";

describe("<StageCompass />", () => {
  it("draws the map with the names of its axes and an orientation in every corner", () => {
    renderWithI18n(
      <StageCompass
        stage={{
          kind: "compass",
          horizontalName: msg`Tempo zmian`,
          verticalName: msg`Kto decyduje?`,
          quadrants: {
            topLeft: "a",
            topRight: "b",
            bottomLeft: "c",
            bottomRight: "d",
          },
        }}
        orientations={["a", "b", "c", "d"].map((id) =>
          createOrientation(id, id, { color: "#2F6E9E" }),
        )}
      />,
    );

    const corners = screen
      .getAllByTestId("orientation-avatar")
      .map((avatar) => avatar.closest(".absolute"));

    expect(screen.getByText("Tempo zmian")).toBeInTheDocument();
    expect(screen.getByText("Kto decyduje?")).toBeInTheDocument();
    expect(corners).toHaveLength(4);
    expect(corners[0]).toHaveClass("top-2", "left-2");
    expect(corners[3]).toHaveClass("right-2", "bottom-2");
  });
});
