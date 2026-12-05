import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PoolGroup } from "./PoolGroup";

const group = {
  id: "idea",
  label: "Idee",
  iconUrl: "bulb.svg",
  orientations: [
    { id: "a", name: "Wolny rynek" },
    { id: "b", name: "Zieleń w mieście" },
  ],
};

describe("<PoolGroup />", () => {
  describe("given an open group", () => {
    it("lists its pills, the dragged one as a trace, each taken whole by the drag layer", () => {
      render(
        <PoolGroup
          group={group}
          isCollapsed={false}
          draggedId="b"
          getHandleProps={(id) => ({ "aria-label": `drag-${id}` })}
          onToggle={vi.fn()}
        />,
      );

      expect(
        screen
          .getByRole("button", { name: /Idee/ })
          .getAttribute("aria-expanded"),
      ).toBe("true");
      expect(screen.getAllByRole("listitem")).toHaveLength(2);
      expect(screen.getByLabelText("drag-a")).toBeTruthy();
    });
  });

  describe("on a phone, where nothing is dragged", () => {
    it("shows the pills, none of them taken by the drag layer", () => {
      render(
        <PoolGroup
          group={group}
          isCollapsed={false}
          isDraggable={false}
          getHandleProps={(id) => ({ "aria-label": `drag-${id}` })}
          onToggle={vi.fn()}
        />,
      );

      expect(screen.queryByLabelText("drag-a")).toBeNull();
      expect(screen.getAllByRole("listitem")).toHaveLength(2);
    });
  });

  describe("given a collapsed group", () => {
    it("hides its pills, and its head opens it", () => {
      const onToggle = vi.fn();

      render(
        <PoolGroup
          group={{ ...group, iconUrl: undefined }}
          isCollapsed
          onToggle={onToggle}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: /Idee/ }));

      expect(screen.queryByRole("list")).toBeNull();
      expect(onToggle).toHaveBeenCalledTimes(1);
    });
  });

  describe("when it opens", () => {
    it("fades its pills in, in a box that grows to them", () => {
      render(
        <PoolGroup group={group} isCollapsed={false} onToggle={vi.fn()} />,
      );
      const list = screen.getByRole("list");

      expect(list.className).toContain("starting:opacity-0");
      expect(list.parentElement?.parentElement?.className).toContain(
        "data-[animating=true]:overflow-y-clip",
      );
    });
  });
});
