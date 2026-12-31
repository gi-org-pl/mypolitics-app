import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "@/utils/vitest/stubPointer";

import { SurveySwipePicture } from "./SurveySwipePicture";

describe("<SurveySwipePicture />", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("has the icon of each side, for the eyes only", () => {
    stubPointer("coarse");

    const { container } = render(<SurveySwipePicture />);

    expect(container.querySelectorAll("img")).toHaveLength(4);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });

  it("has nothing where the quiz is not swiped", () => {
    stubPointer("fine");

    expect(render(<SurveySwipePicture />).container).toBeEmptyDOMElement();
  });
});
