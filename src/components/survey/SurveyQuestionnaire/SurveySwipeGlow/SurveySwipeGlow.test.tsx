import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "@/utils/vitest/stubPointer";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSwipeQuestion } from "@/utils/vitest/survey/swipe/createSwipeQuestion";

import { SurveySwipeGlow } from "./SurveySwipeGlow";

const survey = createSurvey({ questions: [createSwipeQuestion("q")] });

describe("<SurveySwipeGlow />", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("has a canvas for the colour, unseen until there is one", () => {
    stubPointer("coarse");

    const { container } = render(<SurveySwipeGlow survey={survey} />);

    expect(container.querySelector("canvas")).toHaveAttribute(
      "data-swipe-glow",
      "",
    );
    expect(container.querySelector("canvas")).not.toBeVisible();
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });

  it("has nothing where the quiz is not swiped", () => {
    stubPointer("fine");

    expect(
      render(<SurveySwipeGlow survey={survey} />).container,
    ).toBeEmptyDOMElement();
  });
});
