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
    it("lists its pills, the dragged one as a trace, with the drag layer's grips", () => {
      render(
        <PoolGroup
          group={group}
          isCollapsed={false}
          draggedId="b"
          getHandleProps={(id) => ({ "aria-label": `grip-${id}` })}
          onToggle={vi.fn()}
        />,
      );

      expect(
        screen
          .getByRole("button", { name: /Idee/ })
          .getAttribute("aria-expanded"),
      ).toBe("true");
      expect(screen.getAllByRole("listitem")).toHaveLength(2);
      expect(screen.getByLabelText("grip-a")).toBeTruthy();
    });
  });

  describe("on a phone, where nothing is dragged", () => {
    it("shows the pills without grips", () => {
      render(
        <PoolGroup
          group={group}
          isCollapsed={false}
          isDraggable={false}
          getHandleProps={(id) => ({ "aria-label": `grip-${id}` })}
          onToggle={vi.fn()}
        />,
      );

      expect(screen.queryByLabelText("grip-a")).toBeNull();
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
});
