import { describe, expect, it } from "vitest";

import { isAuthDialogLoadError } from "./isAuthDialogLoadError";
import { toAuthDialogLoadError } from "./toAuthDialogLoadError";

describe("isAuthDialogLoadError()", () => {
  it("tells a failed download of the dialog", () => {
    expect(isAuthDialogLoadError(toAuthDialogLoadError(new Error("x")))).toBe(
      true,
    );
  });

  it.each([
    ["an error inside the dialog", new Error("Cannot read properties")],
    ["a failed download that was not marked", new TypeError("Failed to fetch")],
    [
      "something that is not an error",
      "The auth dialog could not be downloaded",
    ],
    ["nothing", undefined],
  ])("does not take %s for one", (_, error) => {
    expect(isAuthDialogLoadError(error)).toBe(false);
  });
});
