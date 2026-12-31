import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "@/utils/vitest/stubPointer";

import { SurveySwipeGlow } from "./SurveySwipeGlow";

describe("<SurveySwipeGlow />", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("has a canvas for the colour, unseen until there is one", () => {
    stubPointer("coarse");

    const { container } = render(<SurveySwipeGlow />);

    expect(container.querySelector("canvas")).toHaveAttribute(
      "data-swipe-glow",
      "",
    );
    expect(container.querySelector("canvas")).not.toBeVisible();
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });

  it("has nothing where the quiz is not swiped", () => {
    stubPointer("fine");

    expect(render(<SurveySwipeGlow />).container).toBeEmptyDOMElement();
  });
});
