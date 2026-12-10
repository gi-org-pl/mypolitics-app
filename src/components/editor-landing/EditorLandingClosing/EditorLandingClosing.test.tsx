import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLandingClosing } from "./EditorLandingClosing";

const renderBand = () => {
  const onStart = vi.fn();

  renderWithI18n(
    <MemoryRouter>
      <EditorLandingClosing
        line="Zrób quiz na następną lekcję"
        slug="kim-jestes-w-lalce"
        colors={["#B5523B", "#3F78C1"]}
        onStart={onStart}
      />
    </MemoryRouter>,
  );

  return { onStart };
};

describe("<EditorLandingClosing />", () => {
  describe("when it is rendered", () => {
    it("says its line and offers the white start of a new quiz", () => {
      renderBand();

      expect(
        screen.getByText("Zrób quiz na następną lekcję"),
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Stwórz quiz" })).toHaveAttribute(
        "href",
        PATHS.editorNew,
      );
    });
  });

  describe("when the start is pressed", () => {
    it("hands the press to the page", () => {
      const { onStart } = renderBand();

      fireEvent.click(screen.getByRole("link", { name: "Stwórz quiz" }));

      expect(onStart).toHaveBeenCalledTimes(1);
    });
  });
});
