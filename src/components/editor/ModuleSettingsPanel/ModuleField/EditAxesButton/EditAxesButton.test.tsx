import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditAxesButton } from "./EditAxesButton";

describe("<EditAxesButton />", () => {
  describe("given a module that shows one axis", () => {
    it("is named 'Edytuj oś'", () => {
      renderWithI18n(<EditAxesButton isSingle onClick={vi.fn()} />);

      expect(screen.getByRole("button", { name: "Edytuj oś" })).toBeTruthy();
    });
  });

  describe("given a module that shows several axes", () => {
    it("is named 'Edytuj osie'", () => {
      renderWithI18n(<EditAxesButton isSingle={false} onClick={vi.fn()} />);

      expect(screen.getByRole("button", { name: "Edytuj osie" })).toBeTruthy();
    });
  });

  describe("when it is pressed", () => {
    it("calls onClick", () => {
      const onClick = vi.fn();

      renderWithI18n(<EditAxesButton isSingle onClick={onClick} />);
      fireEvent.click(screen.getByRole("button"));

      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
