import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithInlineClose } from "./renderWithInlineClose";

describe("renderWithInlineClose()", () => {
  describe("when it renders again", () => {
    it("hands over a new function that still reports the close", () => {
      const seen = vi.fn();
      const { onClose, rerender } = renderWithInlineClose((close) => {
        seen(close);

        return <button type="button" onClick={close} />;
      });

      rerender();
      fireEvent.click(screen.getByRole("button"));

      expect(seen.mock.calls[1][0]).not.toBe(seen.mock.calls[0][0]);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
