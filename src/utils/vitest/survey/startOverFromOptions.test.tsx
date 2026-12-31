import { cleanup, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SurveyControlsOptions } from "@/components/survey/SurveyControls/SurveyControlsOptions/SurveyControlsOptions";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { createSurvey } from "./createSurvey";
import { isResetDisabled } from "./isResetDisabled";
import { startOverFromOptions } from "./startOverFromOptions";

describe("startOverFromOptions() and isResetDisabled()", () => {
  it("start the quiz over through the options, and report a slider that is disabled", async () => {
    const onReset = vi.fn();
    const survey = createSurvey({ id: crypto.randomUUID() });
    renderWithI18n(
      <SurveyControlsOptions
        survey={survey}
        isResetDisabled={false}
        onReset={onReset}
      />,
    );

    expect(await isResetDisabled()).toBe(false);
    await startOverFromOptions();

    expect(onReset).toHaveBeenCalledOnce();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    cleanup();
    renderWithI18n(
      <SurveyControlsOptions
        survey={survey}
        isResetDisabled
        onReset={onReset}
      />,
    );

    expect(await isResetDisabled()).toBe(true);
  }, 20_000);
});
