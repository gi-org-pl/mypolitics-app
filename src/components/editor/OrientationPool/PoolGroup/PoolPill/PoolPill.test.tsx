import { DndContext } from "@dnd-kit/core";
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PoolPill } from "./PoolPill";

const cyclist = { id: "a", name: "Rowerzysta" };

describe("<PoolPill />", () => {
  describe("given an orientation of the pool", () => {
    it("makes the whole pill the handle of the drag layer", () => {
      renderWithI18n(
        <DndContext>
          <PoolPill orientation={cyclist} isTrace={false} />
        </DndContext>,
      );
      const handle = screen.getByLabelText("Przeciągnij: Rowerzysta");

      expect(handle.getAttribute("aria-roledescription")).toBe("draggable");
      expect(handle.textContent).toContain("Rowerzysta");
    });
  });

  describe("given the pill that is dragged", () => {
    it("leaves a trace", () => {
      const { container } = renderWithI18n(
        <PoolPill orientation={{ id: "b" }} isTrace />,
      );

      expect(container.innerHTML).not.toBe(
        renderWithI18n(<PoolPill orientation={{ id: "b" }} isTrace={false} />)
          .container.innerHTML,
      );
    });
  });
});
