import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SWIPE_DIRECTIONS } from "@/constants/survey-swipe";
import { drawSwipeGlow } from "@/utils/survey/swipe-glow/drawSwipeGlow";

import { SurveySwipeSides } from "./SurveySwipeSides";

vi.mock("@/utils/survey/swipe-glow/drawSwipeGlow");

describe("<SurveySwipeSides />", () => {
  it("paints the colour of all four sides once", () => {
    const { container, unmount } = render(<SurveySwipeSides />);

    unmount();

    expect(drawSwipeGlow).toHaveBeenCalledOnce();

    const [[canvases, glows]] = vi.mocked(drawSwipeGlow).mock.calls;

    expect([...canvases][0]).toBeInstanceOf(HTMLCanvasElement);
    expect(glows.map(({ direction }) => direction)).toEqual(SWIPE_DIRECTIONS);
    expect(container).toBeEmptyDOMElement();
  });
});
