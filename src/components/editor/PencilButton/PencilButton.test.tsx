import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PencilButton } from "./PencilButton";

describe("<PencilButton />", () => {
  describe("given what it edits", () => {
    it("is named by it", () => {
      renderWithI18n(
        <PencilButton onClick={vi.fn()}>Edytuj osie</PencilButton>,
      );

      expect(screen.getByRole("button", { name: "Edytuj osie" })).toBeTruthy();
    });
  });

  describe("when it is pressed", () => {
    it("calls onClick", () => {
      const onClick = vi.fn();

      renderWithI18n(<PencilButton onClick={onClick}>Edytuj oś</PencilButton>);
      fireEvent.click(screen.getByRole("button"));

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
