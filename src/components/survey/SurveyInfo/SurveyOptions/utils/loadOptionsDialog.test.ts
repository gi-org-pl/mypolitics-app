import { afterEach, describe, expect, it, vi } from "vitest";

import { isOptionsDialogLoadError } from "./isOptionsDialogLoadError";
import { loadOptionsDialog } from "./loadOptionsDialog";

const DIALOG = "../SurveyOptionsDialog/SurveyOptionsDialog";

describe("loadOptionsDialog()", () => {
  afterEach(() => {
    vi.doUnmock(DIALOG);
    vi.resetModules();
  });

  it("gives the dialog as lazy() takes it", async () => {
    const dialog = () => null;
    vi.doMock(DIALOG, () => ({ SurveyOptionsDialog: dialog }));

    expect((await loadOptionsDialog()).default).toBe(dialog);
  });

  it("marks a failed download", async () => {
    vi.doMock(DIALOG, () => {
      throw new TypeError("Failed to fetch dynamically imported module");
    });

    const error = await loadOptionsDialog().catch((cause) => cause);

    expect(isOptionsDialogLoadError(error)).toBe(true);
    expect(error.cause).toBeInstanceOf(Error);
  });
});
