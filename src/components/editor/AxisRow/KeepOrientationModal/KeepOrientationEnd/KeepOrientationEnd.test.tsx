import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { KeepOrientationEnd } from "./KeepOrientationEnd";

const END = {
  side: "end" as const,
  orientations: [
    { id: "a", name: "Miasto kierowców" },
    { id: "b", name: "Kierowca" },
  ],
};

describe("<KeepOrientationEnd />", () => {
  describe("given the end of a vertical compass axis", () => {
    it("names it Góra and offers its orientations as radios", () => {
      const onKeep = vi.fn();

      renderWithI18n(
        <KeepOrientationEnd
          kind="compass_y"
          end={END}
          keptId="a"
          onKeep={onKeep}
        />,
      );
      fireEvent.click(screen.getByRole("radio", { name: "Kierowca" }));

      expect(screen.getByRole("group", { name: "Góra" })).toBeTruthy();
      expect(
        (
          screen.getByRole("radio", {
            name: "Miasto kierowców",
          }) as HTMLInputElement
        ).checked,
      ).toBe(true);
      expect(onKeep).toHaveBeenCalledWith("b");
    });
  });

  describe("given a type the table does not know", () => {
    it("names the end by its side", () => {
      renderWithI18n(
        <KeepOrientationEnd kind="radar" end={END} onKeep={vi.fn()} />,
      );

      expect(screen.getByRole("group", { name: "end" })).toBeTruthy();
    });
  });
});
