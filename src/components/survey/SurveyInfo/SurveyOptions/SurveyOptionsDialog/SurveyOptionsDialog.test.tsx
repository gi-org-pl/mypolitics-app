import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyOptionsDialog } from "./SurveyOptionsDialog";

const renderDialog = (
  areCheckpointsOn = true,
  { hasCheckpoints = true, hasDemographics = false } = {},
) => {
  const props = { onCheckpointsChange: vi.fn(), onClose: vi.fn() };

  renderWithI18n(
    <SurveyOptionsDialog
      hasCheckpoints={hasCheckpoints}
      hasDemographics={hasDemographics}
      areCheckpointsOn={areCheckpointsOn}
      {...props}
    />,
  );

  return props;
};

describe("<SurveyOptionsDialog />", () => {
  it("is a named dialog with the switch of the checkpoints", () => {
    renderDialog(false);

    expect(screen.getByRole("dialog", { name: "Opcje quizu" })).toBeVisible();
    expect(
      screen.getByRole("switch", { name: "Checkpointy między pytaniami" }),
    ).not.toBeChecked();
  });

  it.each([
    ["checkpoints", { hasCheckpoints: true, hasDemographics: false }],
    ["demographics", { hasCheckpoints: false, hasDemographics: true }],
    ["both", { hasCheckpoints: true, hasDemographics: true }],
  ])("shows the blocks of the options there are: %s", (_, options) => {
    renderDialog(true, options);

    expect(screen.queryAllByRole("switch")).toHaveLength(
      Number(options.hasCheckpoints),
    );
    expect(
      screen.queryAllByRole("heading", {
        name: "Twoje dane w tej przeglądarce",
      }),
    ).toHaveLength(Number(options.hasDemographics));
  });

  it("hands a change on and stays open", () => {
    const { onCheckpointsChange, onClose } = renderDialog();

    fireEvent.click(screen.getByRole("switch"));

    expect(onCheckpointsChange).toHaveBeenCalledWith(false);
    expect(onClose).not.toHaveBeenCalled();
  });

  it.each([
    [
      "the close button",
      () =>
        fireEvent.click(screen.getByRole("button", { name: "Zamknij okno" })),
    ],
    ["Escape", () => fireEvent.keyDown(document, { key: "Escape" })],
  ])("closes with %s", (_, close) => {
    const { onClose } = renderDialog();

    close();

    expect(onClose).toHaveBeenCalled();
  });
});
