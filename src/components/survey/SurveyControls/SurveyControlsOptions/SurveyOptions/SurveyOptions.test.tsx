import { fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyOptions } from "./SurveyOptions";
import { OPTIONS_DIALOG_LOAD_ERROR } from "./SurveyOptions.constants";
import type { SurveyOptionsDialogProps } from "./SurveyOptionsDialog/SurveyOptionsDialog.types";
import { loadOptionsDialog } from "./utils/loadOptionsDialog";

vi.mock("./utils/loadOptionsDialog", () => ({ loadOptionsDialog: vi.fn() }));

// Stands for the dialog: what the real one shows is tested on it.
const Dialog = ({
  areCheckpointsOn,
  onCheckpointsChange,
  onClose,
}: SurveyOptionsDialogProps) => (
  <div role="dialog">
    <button
      type="button"
      onClick={() => onCheckpointsChange(!areCheckpointsOn)}
    >
      switch
    </button>
    <button type="button" onClick={onClose}>
      close
    </button>
  </div>
);

const load = vi.mocked(loadOptionsDialog);
const resolveWith = (dialog: unknown) =>
  ({ default: dialog }) as Awaited<ReturnType<typeof loadOptionsDialog>>;

const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

describe("<SurveyOptions />", () => {
  const onCheckpointsChange = vi.fn();
  const options = (
    <SurveyOptions
      hasCheckpoints
      canSwipe={false}
      hasDemographics={false}
      areCheckpointsOn
      onCheckpointsChange={onCheckpointsChange}
      isResetDisabled={false}
      onReset={vi.fn()}
    />
  );

  beforeEach(() => {
    load.mockReset();
    onCheckpointsChange.mockReset();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  it("is a button that opens a dialog", () => {
    renderWithI18n(options);

    expect(screen.getByRole("button", { name: "Opcje" })).toHaveAttribute(
      "aria-haspopup",
      "dialog",
    );
  });

  it("downloads the dialog only when it is opened, hands the setting on, and closes it", async () => {
    load.mockResolvedValue(resolveWith(Dialog));
    renderWithI18n(options);
    expect(load).not.toHaveBeenCalled();

    press("Opcje");
    await screen.findByRole("dialog");
    press("switch");
    expect(onCheckpointsChange).toHaveBeenCalledWith(false);

    press("close");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens nothing when the download fails, and tries again at the next press", async () => {
    load
      .mockRejectedValueOnce(new Error(OPTIONS_DIALOG_LOAD_ERROR))
      .mockResolvedValue(resolveWith(Dialog));
    renderWithI18n(options);

    press("Opcje");
    await waitFor(() => expect(console.error).toHaveBeenCalled());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    press("Opcje");
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(load).toHaveBeenCalledTimes(2);
  });

  it("passes an error inside the dialog on", async () => {
    const onError = vi.fn();
    const error = new Error("inside");
    load.mockResolvedValue(
      resolveWith(() => {
        throw error;
      }),
    );
    renderWithI18n(<ErrorBoundary onError={onError}>{options}</ErrorBoundary>);

    press("Opcje");

    await waitFor(() => expect(onError).toHaveBeenCalledWith(error));
  });
});
