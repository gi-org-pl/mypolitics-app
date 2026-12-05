import { describe, expect, it } from "vitest";

import { AUTH_DIALOG_LOAD_ERROR } from "../AuthDialogProvider.constants";
import { toAuthDialogLoadError } from "./toAuthDialogLoadError";

describe("toAuthDialogLoadError()", () => {
  it("names the failure of the download, and keeps it as its cause", () => {
    const cause = new TypeError("Failed to fetch dynamically imported module");
    const error = toAuthDialogLoadError(cause);

    expect(error.message).toBe(AUTH_DIALOG_LOAD_ERROR);
    expect(error.cause).toBe(cause);
  });
});
