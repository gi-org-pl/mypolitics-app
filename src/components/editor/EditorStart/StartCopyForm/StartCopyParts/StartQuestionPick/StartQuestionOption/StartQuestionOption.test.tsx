import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartQuestionOption } from "./StartQuestionOption";

const renderOption = (isChecked: boolean) => {
  const onToggle = vi.fn();

  renderWithI18n(
    <ul>
      <StartQuestionOption
        text="Centrum bez samochodów?"
        isChecked={isChecked}
        onToggle={onToggle}
      />
    </ul>,
  );

  return onToggle;
};

describe("<StartQuestionOption />", () => {
  // Athena's Checkbox measures a hidden input with a ResizeObserver, which
  // jsdom does not have.
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a picked question", () => {
    it("is a checked checkbox named by the question's text", () => {
      renderOption(true);

      expect(
        screen.getByRole("checkbox", { name: "Centrum bez samochodów?" }),
      ).toBeChecked();
      expect(screen.getByRole("listitem")).toBeInTheDocument();
    });
  });

  describe("given a question not picked", () => {
    it("is an unchecked checkbox", () => {
      renderOption(false);

      expect(screen.getByRole("checkbox")).not.toBeChecked();
    });
  });

  describe("when the tick is pressed", () => {
    it("toggles the question", () => {
      const onToggle = renderOption(false);

      fireEvent.click(screen.getByRole("checkbox"));

      expect(onToggle).toHaveBeenCalledTimes(1);
    });
  });
});
