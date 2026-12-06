import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AnswerStepIcon } from "./AnswerStepIcon";

vi.mock("@/constants/answer-step-icons", () => ({
  ANSWER_STEP_ICONS: { agree: "agree.svg", "agree-strongly": "strong.svg" },
  CUSTOM_ANSWER_ICON: "custom.svg",
}));

const source = (step: string | null) =>
  render(<AnswerStepIcon step={step} />)
    .container.querySelector("img")
    ?.getAttribute("src");

describe("<AnswerStepIcon />", () => {
  describe("given a step", () => {
    it("draws the icon its row names, as decoration", () => {
      expect(source("agree_strongly")).toBe("strong.svg");
    });
  });

  describe("given a custom answer", () => {
    it("draws the custom answer's mark", () => {
      expect(source(null)).toBe("custom.svg");
    });
  });

  describe("given the small size", () => {
    it("is 20 px instead of 24", () => {
      const { container } = render(
        <AnswerStepIcon step="agree" size="small" />,
      );

      expect(container.querySelector("img")?.className).toContain("size-5");
    });
  });
});
