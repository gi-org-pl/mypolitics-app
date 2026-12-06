import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ConsentButton } from "./ConsentButton";
import { CONSENT_BUTTON_TONE_CLASS_NAMES } from "./ConsentButton.constants";

describe("<ConsentButton />", () => {
  describe.each(["dark", "light"] as const)("given the %s tone", (tone) => {
    it("is a button in that colour that reports a press", () => {
      const onClick = vi.fn();

      render(
        <ConsentButton tone={tone} onClick={onClick}>
          Akceptuję wszystkie
        </ConsentButton>,
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Akceptuję wszystkie" }),
      );

      expect(screen.getByRole("button")).toHaveClass(
        ...CONSENT_BUTTON_TONE_CLASS_NAMES[tone].split(" "),
      );
      expect(onClick).toHaveBeenCalledOnce();
    });
  });
});
