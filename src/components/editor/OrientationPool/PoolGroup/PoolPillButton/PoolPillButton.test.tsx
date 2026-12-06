import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PoolPillButton } from "./PoolPillButton";

describe("<PoolPillButton />", () => {
  describe("when pressed", () => {
    it("opens the orientation it shows", () => {
      const onOpen = vi.fn();

      renderWithI18n(
        <PoolPillButton
          orientation={{ id: "a", name: "Rowerzysta" }}
          onOpen={onOpen}
        />,
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Edytuj orientację: Rowerzysta" }),
      );

      expect(onOpen).toHaveBeenCalledTimes(1);
    });
  });

  describe("given an orientation without a name", () => {
    it("is still a button that opens it", () => {
      const onOpen = vi.fn();

      renderWithI18n(
        <PoolPillButton orientation={{ id: "a" }} onOpen={onOpen} />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(onOpen).toHaveBeenCalledTimes(1);
    });
  });
});
