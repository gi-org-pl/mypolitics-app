import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "@/utils/vitest/stubPointer";

import { SurveySwipeSurface } from "./SurveySwipeSurface";

describe("<SurveySwipeSurface />", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("has the parts the moving card is drawn on", () => {
    stubPointer("coarse");

    const { container } = render(<SurveySwipeSurface />);
    const surface = container.firstElementChild;

    expect(surface).toHaveAttribute("data-swipe-surface");
    expect(surface).toHaveAttribute("aria-hidden", "true");
    expect(surface?.querySelector("canvas")).toBeNull();
  });

  it("has nothing where the quiz is not swiped", () => {
    stubPointer("fine");

    expect(render(<SurveySwipeSurface />).container).toBeEmptyDOMElement();
  });
});
