import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EditorGrip } from "./EditorGrip";

describe("<EditorGrip />", () => {
  describe("given the sortable list's handle props", () => {
    it("is a button with the list's name and listeners", () => {
      const onKeyDown = vi.fn();
      const ref = vi.fn();

      render(
        <EditorGrip
          handleProps={{
            "aria-label": "Przeciągnij: Transport",
            onKeyDown,
            ref,
          }}
        />,
      );
      fireEvent.keyDown(
        screen.getByRole("button", { name: "Przeciągnij: Transport" }),
        { key: " " },
      );

      expect(onKeyDown).toHaveBeenCalledTimes(1);
      expect(ref).toHaveBeenCalled();
    });
  });
});
