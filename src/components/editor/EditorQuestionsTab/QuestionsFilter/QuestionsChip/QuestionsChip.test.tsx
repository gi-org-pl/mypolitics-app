import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { QuestionsChip } from "./QuestionsChip";

const renderChip = (isActive: boolean) => {
  const onSelect = vi.fn();

  render(
    <QuestionsChip
      name="Transport"
      count={3}
      isActive={isActive}
      onSelect={onSelect}
    />,
  );

  return { onSelect, chip: screen.getByRole("button", { name: /Transport/ }) };
};

describe("<QuestionsChip />", () => {
  describe("given a chip that is not chosen", () => {
    it("shows the name and the count, and is not pressed", () => {
      const { chip } = renderChip(false);

      expect(chip).toHaveTextContent("Transport3");
      expect(chip).toHaveAttribute("aria-pressed", "false");
      expect(chip).not.toHaveClass("bg-gi-primary");
    });
  });

  describe("given the chosen chip", () => {
    it("is pressed and filled", () => {
      const { chip } = renderChip(true);

      expect(chip).toHaveAttribute("aria-pressed", "true");
      expect(chip).toHaveClass("bg-gi-primary");
    });
  });

  describe("when it is clicked", () => {
    it("asks to select it", () => {
      const { chip, onSelect } = renderChip(false);

      fireEvent.click(chip);

      expect(onSelect).toHaveBeenCalledTimes(1);
    });
  });
});
