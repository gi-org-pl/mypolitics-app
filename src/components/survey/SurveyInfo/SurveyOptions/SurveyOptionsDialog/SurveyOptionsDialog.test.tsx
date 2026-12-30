import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyOptionsDialog } from "./SurveyOptionsDialog";

const renderDialog = (areCheckpointsOn = true) => {
  const props = { onCheckpointsChange: vi.fn(), onClose: vi.fn() };

  renderWithI18n(
    <SurveyOptionsDialog areCheckpointsOn={areCheckpointsOn} {...props} />,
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
