import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SWIPE_OFF_STORAGE_KEY } from "@/constants/storage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyOptionsDialog } from "./SurveyOptionsDialog";

const renderDialog = (
  areCheckpointsOn = true,
  {
    hasCheckpoints = true,
    canSwipe = false,
    hasDemographics = false,
    isResetDisabled = false,
  } = {},
) => {
  const props = {
    onCheckpointsChange: vi.fn(),
    onReset: vi.fn(),
    onClose: vi.fn(),
  };

  renderWithI18n(
    <SurveyOptionsDialog
      hasCheckpoints={hasCheckpoints}
      canSwipe={canSwipe}
      hasDemographics={hasDemographics}
      areCheckpointsOn={areCheckpointsOn}
      isResetDisabled={isResetDisabled}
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
    ["checkpoints", { hasCheckpoints: true }],
    ["swiping", { canSwipe: true }],
    ["demographics", { hasDemographics: true }],
    ["all", { hasCheckpoints: true, canSwipe: true, hasDemographics: true }],
  ])("shows the blocks of the options there are: %s", (_, options) => {
    const blocks = {
      hasCheckpoints: false,
      canSwipe: false,
      hasDemographics: false,
      ...options,
    };

    renderDialog(true, blocks);

    expect(screen.queryAllByRole("switch")).toHaveLength(
      Number(blocks.hasCheckpoints) + Number(blocks.canSwipe),
    );
    expect(
      screen.queryAllByRole("heading", {
        name: "Twoje dane w tej przeglądarce",
      }),
    ).toHaveLength(Number(blocks.hasDemographics));
  });

  it("has the reset section even where the quiz has no option", () => {
    renderDialog(true, { hasCheckpoints: false });

    expect(screen.queryAllByRole("switch")).toHaveLength(0);
    expect(
      screen.getByRole("heading", { name: "Zacznij od nowa" }),
    ).toBeVisible();
    expect(
      screen.getByRole("slider", { name: "Przesuń, aby zacząć od nowa" }),
    ).toBeVisible();
  });

  it("closes the dialog and then starts the quiz over, when the slider is done", () => {
    const order: string[] = [];
    const props = {
      onCheckpointsChange: vi.fn(),
      onClose: vi.fn(() => order.push("close")),
      onReset: vi.fn(() => order.push("reset")),
    };

    renderWithI18n(
      <SurveyOptionsDialog
        hasCheckpoints
        canSwipe={false}
        hasDemographics={false}
        areCheckpointsOn
        isResetDisabled={false}
        {...props}
      />,
    );
    fireEvent.keyDown(
      screen.getByRole("slider", { name: "Przesuń, aby zacząć od nowa" }),
      { key: "End" },
    );

    expect(order).toEqual(["close", "reset"]);
  });

  it("starts nothing over where there is nothing to start over from", () => {
    const { onReset, onClose } = renderDialog(true, { isResetDisabled: true });

    fireEvent.keyDown(
      screen.getByRole("slider", { name: "Przesuń, aby zacząć od nowa" }),
      { key: "End" },
    );

    expect(onReset).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("hands a change on and stays open", () => {
    const { onCheckpointsChange, onClose } = renderDialog();

    fireEvent.click(screen.getByRole("switch"));

    expect(onCheckpointsChange).toHaveBeenCalledWith(false);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("switches answering by swiping off, for good", () => {
    renderDialog(true, { canSwipe: true });

    const swipe = screen.getByRole("switch", {
      name: "Odpowiadanie przesunięciem",
    });

    expect(swipe).toBeChecked();

    fireEvent.click(swipe);

    expect(swipe).not.toBeChecked();
    expect(localStorage.getItem(SWIPE_OFF_STORAGE_KEY)).toBe("true");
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
