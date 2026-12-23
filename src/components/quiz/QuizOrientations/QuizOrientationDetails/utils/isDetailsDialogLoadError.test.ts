import { describe, expect, it } from "vitest";

import { DETAILS_DIALOG_LOAD_ERROR } from "../QuizOrientationDetails.constants";
import { isDetailsDialogLoadError } from "./isDetailsDialogLoadError";

describe("isDetailsDialogLoadError()", () => {
  it("tells a failed download of the dialog", () => {
    expect(isDetailsDialogLoadError(new Error(DETAILS_DIALOG_LOAD_ERROR))).toBe(
      true,
    );
  });

  it.each([
    ["an error inside the dialog", new Error("Cannot read properties")],
    ["what is not an error", "text"],
  ])("does not tell %s", (_, error) => {
    expect(isDetailsDialogLoadError(error)).toBe(false);
  });
});
