import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useRichTextEditor } from "./useRichTextEditor";

describe("useRichTextEditor()", () => {
  describe("given Markdown", () => {
    it("reads it, and hands back Markdown on a change", async () => {
      const onChange = vi.fn();
      const { result } = renderHook(() =>
        useRichTextEditor({ label: "Opis", value: "tekst", onChange }),
      );

      await waitFor(() => expect(result.current).toBeTruthy());
      expect(result.current?.getMarkdown()).toBe("tekst");

      act(() => {
        result.current?.commands.toggleBulletList();
      });
      expect(onChange).toHaveBeenLastCalledWith("- tekst");
    });
  });

  describe("given a value changed from outside", () => {
    it("replaces the text without reporting a change, and leaves an equal one alone", async () => {
      const onChange = vi.fn();
      const { result, rerender } = renderHook(
        ({ value }) => useRichTextEditor({ label: "Opis", value, onChange }),
        {
          initialProps: { value: "pierwszy" },
        },
      );

      await waitFor(() => expect(result.current).toBeTruthy());
      rerender({ value: "drugi" });
      await waitFor(() => expect(result.current?.getMarkdown()).toBe("drugi"));
      rerender({ value: "drugi\n\n" });

      expect(result.current?.getMarkdown()).toBe("drugi");
      expect(onChange).not.toHaveBeenCalled();
    });
  });
});
