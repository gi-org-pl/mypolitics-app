import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EditorLandingStep } from "./EditorLandingStep";

const renderStep = (note?: string) =>
  render(
    <ol>
      <EditorLandingStep
        number={2}
        title="Popraw, co chcesz"
        text="Zmieniasz treść pytań."
        note={note}
      >
        <button type="button">Kawałek edytora</button>
      </EditorLandingStep>
    </ol>,
  );

describe("<EditorLandingStep />", () => {
  describe("when it is rendered", () => {
    it("is an item with its name as a heading of the third level and its line", () => {
      renderStep();

      expect(screen.getByRole("listitem")).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 3, name: "Popraw, co chcesz" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Zmieniasz treść pytań.")).toBeInTheDocument();
    });

    it("shows its number as decoration, the list says the order", () => {
      renderStep();

      expect(screen.getByText("2")).toHaveAttribute("aria-hidden", "true");
    });

    it("shows the piece of the editor as a picture that cannot be used", () => {
      renderStep();

      expect(
        screen
          .getByRole("button", { name: "Kawałek edytora" })
          .closest("[inert]"),
      ).not.toBe(null);
    });
  });

  describe("given a note", () => {
    it("adds it under the line", () => {
      renderStep("Zwykle trwa to do 3 dni.");

      expect(screen.getByText("Zwykle trwa to do 3 dni.")).toBeInTheDocument();
    });
  });
});
