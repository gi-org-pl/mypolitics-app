import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizFactChip } from "../QuizFactChip";
import { CHIP_CLASS_NAME } from "../QuizFactChip.constants";
import { QuizFactChipSkeleton } from "./QuizFactChipSkeleton";

describe("<QuizFactChipSkeleton />", () => {
  it("is sized by the text in the box of the real chip, and does not show it", () => {
    render(
      <>
        <QuizFactChip icon="/clock.svg" label="15 min" />
        <QuizFactChipSkeleton tone="dark" label="10 min" />
      </>,
    );

    expect(screen.getByText("15 min")).toHaveClass(CHIP_CLASS_NAME);
    expect(screen.getByText("10 min")).toHaveClass(CHIP_CLASS_NAME);
    expect(screen.getByText("10 min")).toHaveClass("invisible");
    expect(screen.getByText("15 min")).not.toHaveClass("invisible");
  });
});
