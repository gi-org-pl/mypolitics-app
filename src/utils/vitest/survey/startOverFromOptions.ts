import { fireEvent } from "@testing-library/react";
import { expect, vi } from "vitest";

import { openResetSlider } from "./openResetSlider";

// Starts the quiz on screen over the way a person does: the options, then the
// slider of the reset taken to its end. It returns once the screen has taken
// the new start and takes presses again.
export const startOverFromOptions = async (): Promise<void> => {
  fireEvent.keyDown(await openResetSlider(), { key: "End" });
  await vi.waitFor(() =>
    expect(
      document.querySelector("[data-locked]")?.getAttribute("data-locked"),
    ).not.toBe("true"),
  );
};
