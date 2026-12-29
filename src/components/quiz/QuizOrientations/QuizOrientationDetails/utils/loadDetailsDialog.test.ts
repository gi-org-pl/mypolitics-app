import { afterEach, describe, expect, it, vi } from "vitest";

import { isDetailsDialogLoadError } from "./isDetailsDialogLoadError";
import { loadDetailsDialog } from "./loadDetailsDialog";

const DIALOG =
  "@/components/shared/OrientationDetailsDialog/OrientationDetailsDialog";

describe("loadDetailsDialog()", () => {
  afterEach(() => {
    vi.doUnmock(DIALOG);
    vi.resetModules();
  });

  it("gives the dialog as lazy() takes it", async () => {
    const dialog = () => null;
    vi.doMock(DIALOG, () => ({ OrientationDetailsDialog: dialog }));

    expect((await loadDetailsDialog()).default).toBe(dialog);
  });

  it("marks a failed download", async () => {
    vi.doMock(DIALOG, () => {
      throw new TypeError("Failed to fetch dynamically imported module");
    });

    const error = await loadDetailsDialog().catch((cause) => cause);

    expect(isDetailsDialogLoadError(error)).toBe(true);
    expect(error.cause).toBeInstanceOf(Error);
  });
});
