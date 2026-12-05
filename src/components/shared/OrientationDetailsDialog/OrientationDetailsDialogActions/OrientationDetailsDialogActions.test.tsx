import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import compareMarksIconUrl from "@/assets/icons/compare-marks.svg";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationDetailsDialogActions } from "./OrientationDetailsDialogActions";

describe("<OrientationDetailsDialogActions />", () => {
  it('is "Porównaj" with the icon of two orientation marks, and starts the comparison', () => {
    const onCompare = vi.fn();

    renderWithI18n(<OrientationDetailsDialogActions onCompare={onCompare} />);

    const button = screen.getByRole("button", { name: "Porównaj" });

    expect(button).toContainElement(
      screen.getByTestId("orientation-details-compare-icon"),
    );
    expect(
      screen.getByTestId("orientation-details-compare-icon"),
    ).toHaveAttribute("aria-hidden", "true");
    expect(
      screen.getByTestId("orientation-details-compare-icon").style.maskImage,
    ).toBe(`url("${compareMarksIconUrl}")`);

    fireEvent.click(button);

    expect(onCompare).toHaveBeenCalledTimes(1);
  });
});
