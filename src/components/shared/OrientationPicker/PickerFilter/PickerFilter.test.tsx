import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PickerFilter } from "./PickerFilter";

describe("<PickerFilter />", () => {
  describe("given kinds", () => {
    it("presses Wszystkie by default, and hands on a kind or none", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <PickerFilter
          groups={[
            {
              id: "idea",
              label: "Idee",
              iconUrl: "bulb.svg",
              orientations: [],
            },
            { id: "other", label: "Inne", orientations: [] },
          ]}
          onChange={onChange}
        />,
      );

      expect(
        screen
          .getByRole("button", { name: "Wszystkie" })
          .getAttribute("aria-pressed"),
      ).toBe("true");
      fireEvent.click(screen.getByRole("button", { name: "Idee" }));
      fireEvent.click(screen.getByRole("button", { name: "Wszystkie" }));

      expect(onChange.mock.calls).toEqual([["idea"], [undefined]]);
      expect(
        screen
          .getByRole("button", { name: "Idee" })
          .querySelector("[aria-hidden]"),
      ).toBeTruthy();
      expect(
        screen
          .getByRole("button", { name: "Inne" })
          .querySelector("[aria-hidden]"),
      ).toBeNull();
    });
  });
});
