import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  ORIENTATION_ROW_CLASS_NAME,
  ORIENTATION_ROW_SIZE_CLASS_NAMES,
} from "@/constants/orientation-row";

import { SkeletonOrientationRow } from "./SkeletonOrientationRow";

describe("<SkeletonOrientationRow />", () => {
  describe("given a size", () => {
    it.each(["card", "band", "hero"] as const)(
      "takes the place of the real row of the %s size, hidden from assistive technology",
      (size) => {
        render(<SkeletonOrientationRow size={size} />);

        const row = screen.getByTestId("skeleton-orientation-row");

        expect(row).toHaveAttribute("aria-hidden", "true");
        expect(row).toHaveClass(
          ORIENTATION_ROW_CLASS_NAME,
          ORIENTATION_ROW_SIZE_CLASS_NAMES[size],
        );
      },
    );
  });
});
