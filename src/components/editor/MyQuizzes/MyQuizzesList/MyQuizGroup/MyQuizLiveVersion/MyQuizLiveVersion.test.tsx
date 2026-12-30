import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizLiveVersion } from "./MyQuizLiveVersion";

describe("<MyQuizLiveVersion />", () => {
  it.each([
    ["published", "Opublikowany"],
    ["unlisted", "Tylko z linkiem"],
  ] as const)("names the %s version and its status", (status, label) => {
    renderWithI18n(<MyQuizLiveVersion status={status} number={2} />);

    expect(screen.getByText("Wersja 2")).toBeVisible();
    expect(screen.getByText(label)).toBeVisible();
  });
});
