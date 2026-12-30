import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ScoreTray } from "./ScoreTray";

describe("<ScoreTray />", () => {
  describe("given a side with 4 points of 6", () => {
    it("fills 4 of its 6 places and says it in words", () => {
      const slotsRef = vi.fn();

      renderWithI18n(
        <ScoreTray
          entry={createHolidayExample().result.mountains}
          slotsRef={slotsRef}
        />,
      );
      const slots: Element = slotsRef.mock.calls[0][0];

      expect(screen.getByText("Góry")).toBeInTheDocument();
      expect(screen.getByText("Punkty: 4 z 6")).toBeInTheDocument();
      expect(slots.children).toHaveLength(6);
      expect(slots.querySelectorAll("[data-filled=true]")).toHaveLength(4);
    });
  });
});
