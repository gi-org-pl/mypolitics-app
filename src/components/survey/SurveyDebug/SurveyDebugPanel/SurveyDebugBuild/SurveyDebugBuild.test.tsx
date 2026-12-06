import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebugBuild } from "./SurveyDebugBuild";

describe("<SurveyDebugBuild />", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("lists what the build was given and the language", () => {
    vi.stubEnv("VITE_QUIZ_MOCKS", "true");
    vi.stubEnv("VITE_API_URL", "https://api.example.test");

    renderWithI18n(<SurveyDebugBuild />);

    const section = screen.getByRole("region", { name: "Build" });

    expect(section).toHaveTextContent("Adres APIhttps://api.example.test");
    expect(section).toHaveTextContent("Mocki quizówtak");
    expect(section).toHaveTextContent("Statystyki odpowiedzinie");
    expect(section).toHaveTextContent("Językpl");
  });
});
