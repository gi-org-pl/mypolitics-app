import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HowItWorksScene } from "./HowItWorksScene";

describe("<HowItWorksScene />", () => {
  it("is a region named by its heading, with the sentence, the control and the picture", () => {
    render(
      <HowItWorksScene
        headingId="scene"
        title="Tytuł"
        sentence="Zdanie."
        control={<button type="button">Przełącz</button>}
      >
        <p>Obraz</p>
      </HowItWorksScene>,
    );
    const scene = within(screen.getByRole("region", { name: "Tytuł" }));

    expect(scene.getByRole("heading", { level: 2 })).toHaveAttribute(
      "id",
      "scene",
    );
    expect(scene.getByText("Zdanie.")).toBeInTheDocument();
    expect(scene.getByRole("button")).toBeInTheDocument();
    expect(scene.getByText("Obraz")).toBeInTheDocument();
  });
});
