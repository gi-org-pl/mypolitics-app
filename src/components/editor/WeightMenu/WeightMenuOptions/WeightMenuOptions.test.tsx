import { fireEvent, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { WeightMenuOptions } from "./WeightMenuOptions";

describe("<WeightMenuOptions />", () => {
  describe("when a weight is pressed", () => {
    it("picks it", () => {
      const onPick = vi.fn();

      renderWithI18n(
        <WeightMenuOptions
          menuId="m"
          menuRef={createRef()}
          presets={[1, 2]}
          value={1}
          onPick={onPick}
        />,
      );
      fireEvent.click(screen.getByRole("menuitemradio", { name: "×2" }));

      expect(onPick).toHaveBeenCalledWith(2);
    });
  });
});
