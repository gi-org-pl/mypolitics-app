import { fireEvent, screen } from "@testing-library/react";
import { expect, vi } from "vitest";

// The dialog of the options is a chunk of its own; its first load in a test
// takes a while.
const LAZY_LOAD_MS = 10_000;

// Opens the options of the quiz on screen and returns the slider that starts
// the quiz over. `vi.waitFor` goes on under fake timers, which the queries of
// Testing Library do not.
export const openResetSlider = async (): Promise<HTMLElement> => {
  // The frame takes no press while its content changes.
  await vi.waitFor(() =>
    expect(
      document.querySelector("[data-locked]")?.getAttribute("data-locked"),
    ).not.toBe("true"),
  );
  fireEvent.click(screen.getByRole("button", { name: "Opcje" }));

  return vi.waitFor(
    () => screen.getByRole("slider", { name: "Przesuń, aby zacząć od nowa" }),
    { timeout: LAZY_LOAD_MS },
  );
};
