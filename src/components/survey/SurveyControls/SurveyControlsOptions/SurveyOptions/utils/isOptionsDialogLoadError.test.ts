import { describe, expect, it } from "vitest";

import { OPTIONS_DIALOG_LOAD_ERROR } from "../SurveyOptions.constants";
import { isOptionsDialogLoadError } from "./isOptionsDialogLoadError";

describe("isOptionsDialogLoadError()", () => {
  it("tells a failed download of the dialog", () => {
    expect(isOptionsDialogLoadError(new Error(OPTIONS_DIALOG_LOAD_ERROR))).toBe(
      true,
    );
  });

  it.each([
    ["an error inside the dialog", new Error("Cannot read properties")],
    ["what is not an error", "text"],
  ])("does not tell %s", (_, error) => {
    expect(isOptionsDialogLoadError(error)).toBe(false);
  });
});
