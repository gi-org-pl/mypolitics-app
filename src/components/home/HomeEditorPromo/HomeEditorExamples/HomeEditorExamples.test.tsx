import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { HomeEditorExamples } from "./HomeEditorExamples";

describe("<HomeEditorExamples />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("draws the example that is on", () => {
    renderWithI18n(
      <HomeEditorExamples id="commune" isPlaying onStoryEnd={() => {}} />,
    );

    expect(
      screen.getByText("Skąd energia dla naszej gminy?"),
    ).toBeInTheDocument();
  });

  describe("when another one is chosen", () => {
    it("draws it in place of the first one, and reports the end of its own story", () => {
      const onStoryEnd = vi.fn();
      const { rerender } = renderWithI18n(
        <HomeEditorExamples id="commune" isPlaying onStoryEnd={onStoryEnd} />,
      );

      onStoryEnd.mockClear();
      rerender(
        <I18nProvider i18n={i18n}>
          <HomeEditorExamples id="friends" isPlaying onStoryEnd={onStoryEnd} />
        </I18nProvider>,
      );

      expect(
        screen.queryByText("Skąd energia dla naszej gminy?"),
      ).not.toBeInTheDocument();
      expect(screen.getByText("Góry czy plaża?")).toBeInTheDocument();
      expect(onStoryEnd).toHaveBeenCalledExactlyOnceWith("friends");
    });
  });
});
