import { fireEvent, screen } from "@testing-library/react";
import { vi } from "vitest";

import { openResetSlider } from "./openResetSlider";

// Whether the quiz on screen cannot be started over now: the slider of the
// reset in its options is disabled. The options are closed again.
export const isResetDisabled = async (): Promise<boolean> => {
  const slider = await openResetSlider();
  const isDisabled = slider.getAttribute("aria-disabled") === "true";

  fireEvent.click(screen.getByRole("button", { name: "Zamknij okno" }));
  await vi.waitFor(() =>
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
  );

  return isDisabled;
};
