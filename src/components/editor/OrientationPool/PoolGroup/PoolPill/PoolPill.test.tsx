import { DndContext } from "@dnd-kit/core";
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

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

  describe("given a form to open", () => {
    const setup = () => {
      const onOpen = vi.fn();

      renderWithI18n(
        <DndContext>
          <PoolPill orientation={cyclist} isTrace={false} onOpen={onOpen} />
        </DndContext>,
      );

      return {
        onOpen,
        handle: screen.getByLabelText("Przeciągnij: Rowerzysta"),
      };
    };

    it("opens the orientation on a click", () => {
      const { onOpen, handle } = setup();

      fireEvent.click(handle);

      expect(onOpen).toHaveBeenCalledTimes(1);
    });

    it("opens it on Enter, and leaves other keys to the drag layer", () => {
      const { onOpen, handle } = setup();

      fireEvent.keyDown(handle, { key: "Enter" });
      fireEvent.keyDown(handle, { key: "ArrowDown", code: "ArrowDown" });

      expect(onOpen).toHaveBeenCalledTimes(1);
    });
  });
});
