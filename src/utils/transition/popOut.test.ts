import { describe, expect, it } from "vitest";

import { popOut } from "./popOut";

const createRow = (top: number, isLeaving = true) => {
  const row = document.createElement("li");

  if (isLeaving) row.setAttribute("inert", "");
  Object.defineProperties(row, {
    offsetTop: {
      // Laid out again once a row before it is out of the flow.
      get: () =>
        top -
        (Array.from(row.parentElement?.children ?? []).filter(
          (sibling) =>
            sibling !== row &&
            (sibling as HTMLElement).style.position === "absolute",
        ).length > 0
          ? 40
          : 0),
    },
    offsetLeft: { value: 16 },
    offsetWidth: { value: 300 },
  });

  return row;
};

describe("popOut()", () => {
  describe("given an element 120 px down its list", () => {
    it("takes it out of the flow at that place, as wide as it was, and lets clicks pass", () => {
      const element = createRow(120);

      document.createElement("ol").append(element);
      popOut(element);

      expect(element.style).toMatchObject({
        position: "absolute",
        top: "120px",
        left: "16px",
        width: "300px",
        pointerEvents: "none",
      });
    });
  });

  describe("given rows that leave together", () => {
    it("measures every one of them before any moves, and takes them out together", () => {
      const list = document.createElement("ol");
      const staying = createRow(0, false);
      const first = createRow(40);
      const second = createRow(80);

      list.append(staying, first, second);
      popOut(first);
      popOut(second);

      expect(first.style.top).toBe("40px");
      expect(second.style.top).toBe("80px");
      expect(staying.style.position).toBe("");
    });
  });
});
