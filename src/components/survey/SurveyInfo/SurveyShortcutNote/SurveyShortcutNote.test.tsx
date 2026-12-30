import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { isApplePlatform } from "@/utils/dom/isApplePlatform";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubPointer } from "@/utils/vitest/stubPointer";

import { SurveyShortcutNote } from "./SurveyShortcutNote";

vi.mock("@/utils/dom/isApplePlatform", () => ({
  isApplePlatform: vi.fn(() => false),
}));

const NOTE = "Pokaż skróty";

describe("<SurveyShortcutNote />", () => {
  beforeEach(() => {
    stubPointer("fine");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.mocked(isApplePlatform).mockReturnValue(false);
  });

  it("names Ctrl", () => {
    renderWithI18n(<SurveyShortcutNote />);

    expect(screen.getByText(NOTE)).toHaveTextContent("Pokaż skrótyCtrl");
  });

  it("names the Command key on an Apple keyboard", () => {
    vi.mocked(isApplePlatform).mockReturnValue(true);
    renderWithI18n(<SurveyShortcutNote />);

    expect(screen.getByRole("img", { name: "Cmd" })).toBeInTheDocument();
    expect(screen.queryByText("Ctrl")).not.toBeInTheDocument();
  });

  it("is not there on a phone", () => {
    stubPointer("coarse");
    renderWithI18n(<SurveyShortcutNote />);

    expect(screen.queryByText(NOTE)).not.toBeInTheDocument();
  });

  it.each(["Control", "Meta"])("fills the cap while %s is held", (key) => {
    renderWithI18n(<SurveyShortcutNote />);
    expect(screen.getByText("Ctrl")).toHaveAttribute("data-held", "false");

    fireEvent.keyDown(window, { key });
    expect(screen.getByText("Ctrl")).toHaveAttribute("data-held", "true");

    fireEvent.keyUp(window, { key });
    expect(screen.getByText("Ctrl")).toHaveAttribute("data-held", "false");
  });
});
