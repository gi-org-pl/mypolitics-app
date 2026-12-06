import { fireEvent, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesSortOptions } from "./MyQuizzesSortOptions";

describe("<MyQuizzesSortOptions />", () => {
  describe("given the current order", () => {
    it("lists every order, ticks and focuses the current one, and picks on a press", () => {
      const onPick = vi.fn();

      renderWithI18n(
        <MyQuizzesSortOptions
          menuId="sort"
          menuRef={createRef()}
          sort="changed"
          onPick={onPick}
        />,
      );

      expect(
        screen.getAllByRole("menuitemradio").map((item) => item.textContent),
      ).toEqual(["Według statusu", "Ostatnio zmienione", "Nazwa"]);
      const current = screen.getByRole("menuitemradio", {
        name: "Ostatnio zmienione",
      });

      expect(current).toHaveAttribute("aria-checked", "true");
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Nazwa" }));
      expect(onPick).toHaveBeenCalledWith("title");
    });
  });
});
