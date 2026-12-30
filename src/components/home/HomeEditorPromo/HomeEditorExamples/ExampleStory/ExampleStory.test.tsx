import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HOME_EDITOR_EXAMPLES } from "@/constants/home-editor-examples";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { ExampleStory } from "./ExampleStory";
import { STORY_STEP_MS } from "./ExampleStory.constants";

const renderStory = (onEnd = vi.fn()) => {
  renderWithI18n(
    <ExampleStory
      example={HOME_EDITOR_EXAMPLES.commune}
      isPlaying
      onEnd={onEnd}
    />,
  );

  return onEnd;
};

const playStep = () =>
  act(() => {
    vi.advanceTimersByTime(STORY_STEP_MS);
  });

const getPeople = () => screen.getAllByTestId("home-editor-person");
const getReport = () =>
  screen.getByText("Raport z zebranych wyników").closest("div");

describe("<ExampleStory />", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("shows the title of the quiz and tells the story in words for assistive technology", () => {
    renderStory();

    expect(
      screen.getByText("Skąd energia dla naszej gminy?"),
    ).toBeInTheDocument();
    expect(screen.getByText(/^Przykład: sześcioro mieszkańców/)).toHaveClass(
      "sr-only",
    );
  });

  it("hides the picture from assistive technology", () => {
    renderStory();

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    for (const person of getPeople()) {
      expect(person).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("takes the group from the crowd to the result and shows the report last", () => {
    const onEnd = renderStory();

    expect(getPeople()).toHaveLength(6);
    expect(getPeople()[0].style.left).toBe("var(--crowd-left)");
    expect(getReport()).toHaveClass("opacity-0");

    playStep();
    expect(getPeople()[0].style.left).toBe("var(--crowd-left)");

    playStep();
    expect(getPeople()[0].style.left).toContain("var(--stage)");
    expect(getReport()).toHaveClass("opacity-0");
    expect(onEnd).not.toHaveBeenCalled();

    playStep();
    expect(getReport()).not.toHaveClass("opacity-0");
    expect(onEnd).toHaveBeenCalledExactlyOnceWith("commune");
  });

  describe("given reduced motion", () => {
    it("shows everything at once", () => {
      stubReducedMotion(true);
      renderStory();

      expect(getPeople()[0].style.left).toContain("var(--stage)");
      expect(getReport()).not.toHaveClass("opacity-0");
    });
  });
});
