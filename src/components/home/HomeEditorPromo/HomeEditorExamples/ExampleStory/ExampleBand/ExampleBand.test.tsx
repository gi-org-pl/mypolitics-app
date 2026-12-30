import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ExampleBand } from "./ExampleBand";

describe("<ExampleBand />", () => {
  it("shows the title and a hidden picture of every orientation", () => {
    renderWithI18n(
      <ExampleBand
        slug="quiz"
        title="Góry czy plaża?"
        orientations={[
          createOrientation("a", "A", { color: "#2F7F79" }),
          createOrientation("b", "B"),
        ]}
      />,
    );

    const avatars = screen.getAllByTestId("orientation-avatar");

    expect(screen.getByText("Góry czy plaża?")).toBeInTheDocument();
    expect(avatars).toHaveLength(2);
    expect(avatars[0].closest("[aria-hidden='true']")).not.toBeNull();
  });
});
