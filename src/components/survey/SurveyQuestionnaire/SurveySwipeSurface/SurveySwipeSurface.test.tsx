import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "@/utils/vitest/stubPointer";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSwipeQuestion } from "@/utils/vitest/survey/swipe/createSwipeQuestion";

import { SurveySwipeSurface } from "./SurveySwipeSurface";

const survey = createSurvey({ questions: [createSwipeQuestion("q")] });

describe("<SurveySwipeSurface />", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("has the parts the moving card is drawn on", () => {
    stubPointer("coarse");

    const { container } = render(<SurveySwipeSurface survey={survey} />);
    const surface = container.firstElementChild;

    expect(surface).toHaveAttribute("data-swipe-surface");
    expect(surface).toHaveAttribute("aria-hidden", "true");
    expect(
      surface?.querySelector("[data-swipe-screen] > canvas"),
    ).toHaveAttribute("data-swipe-glow", "card");
  });

  it("has nothing where the quiz is not swiped", () => {
    stubPointer("fine");

    expect(
      render(<SurveySwipeSurface survey={survey} />).container,
    ).toBeEmptyDOMElement();
  });
});
