import { act, renderHook } from "@testing-library/react";
import { type ChangeEvent, type KeyboardEvent, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { useTitleField } from "./useTitleField";

const type = (text: string) =>
  ({ target: { value: text } }) as ChangeEvent<HTMLInputElement>;

const press = (key: string) => {
  const blur = vi.fn();
  const preventDefault = vi.fn();
  const stopPropagation = vi.fn();

  return {
    event: {
      key,
      preventDefault,
      stopPropagation,
      currentTarget: { blur },
    } as unknown as KeyboardEvent<HTMLInputElement>,
    blur,
    preventDefault,
    stopPropagation,
  };
};

// The field over a title that takes what is saved, as a draft does.
const renderSavingField = (saved: string) => {
  const onRename = vi.fn();
  const { result } = renderHook(() => {
    const [title, setTitle] = useState(saved);
    const field = useTitleField(title, (next) => {
      onRename(next);
      setTitle(next);
    });

    return { title, field };
  });

  return { result, onRename };
};

describe("useTitleField", () => {
  describe("given a title", () => {
    it("starts with it", () => {
      const { result } = renderHook(() => useTitleField("Quiz", vi.fn()));

      expect(result.current.value).toBe("Quiz");
    });
  });

  describe("when a title is typed and the field not left", () => {
    it("saves it trimmed and keeps the typed space in the field", () => {
      const { result, onRename } = renderSavingField("Quiz");

      act(() => result.current.field.onFocus());
      act(() => result.current.field.onChange(type("Nowy")));
      act(() => result.current.field.onChange(type("Nowy ")));

      expect(result.current.title).toBe("Nowy");
      expect(result.current.field.value).toBe("Nowy ");
      expect(onRename).toHaveBeenCalledTimes(1);
    });
  });

  describe("when a changed title is left", () => {
    it("saves it trimmed", () => {
      const onRename = vi.fn();
      const { result } = renderHook(() => useTitleField("Quiz", onRename));

      act(() => result.current.onFocus());
      act(() => result.current.onChange(type("  Nowy  ")));
      act(() => result.current.onBlur());

      expect(onRename).toHaveBeenCalledWith("Nowy");
      expect(result.current.value).toBe("Nowy");
    });
  });

  describe("when the title is left unchanged", () => {
    it("saves nothing", () => {
      const onRename = vi.fn();
      const { result } = renderHook(() => useTitleField("Quiz", onRename));

      act(() => result.current.onChange(type("Quiz ")));
      act(() => result.current.onBlur());

      expect(onRename).not.toHaveBeenCalled();
    });
  });

  describe("when Enter is pressed", () => {
    it("leaves the field, which saves, and adds no line", () => {
      const { result } = renderHook(() => useTitleField("Quiz", vi.fn()));
      const { event, blur, preventDefault } = press("Enter");

      act(() => result.current.onKeyDown(event));

      expect(blur).toHaveBeenCalled();
      expect(preventDefault).toHaveBeenCalled();
    });
  });

  describe("when Escape is pressed", () => {
    it("puts back the title from before the typing, also in the draft", () => {
      const { result } = renderSavingField("Quiz");
      const { event, blur, stopPropagation } = press("Escape");

      act(() => result.current.field.onFocus());
      act(() => result.current.field.onChange(type("Inny")));
      act(() => result.current.field.onChange(type("Inny quiz")));
      act(() => result.current.field.onKeyDown(event));
      act(() => result.current.field.onBlur());

      expect(blur).toHaveBeenCalled();
      expect(result.current.field.value).toBe("Quiz");
      expect(result.current.title).toBe("Quiz");
      expect(stopPropagation).toHaveBeenCalled();
    });

    it("puts back the title the field was last left with", () => {
      const { result } = renderSavingField("Quiz");

      act(() => result.current.field.onFocus());
      act(() => result.current.field.onChange(type("Nowy")));
      act(() => result.current.field.onBlur());
      act(() => result.current.field.onFocus());
      act(() => result.current.field.onChange(type("Inny")));
      act(() => result.current.field.onKeyDown(press("Escape").event));

      expect(result.current.title).toBe("Nowy");
    });

    it("leaves the key to what is around the field when nothing was typed", () => {
      const { result } = renderHook(() => useTitleField("Quiz", vi.fn()));
      const { event, stopPropagation } = press("Escape");

      act(() => result.current.onKeyDown(event));

      expect(stopPropagation).not.toHaveBeenCalled();
    });
  });

  describe("when another key is pressed", () => {
    it("does nothing", () => {
      const { result } = renderHook(() => useTitleField("Quiz", vi.fn()));
      const { event, blur } = press("a");

      act(() => result.current.onKeyDown(event));

      expect(blur).not.toHaveBeenCalled();
    });
  });

  describe("when the title changes from outside", () => {
    it("shows it while the author is not typing", () => {
      const { result, rerender } = renderHook(
        ({ title }) => useTitleField(title, vi.fn()),
        { initialProps: { title: "Quiz" } },
      );

      rerender({ title: "Wczytany" });

      expect(result.current.value).toBe("Wczytany");
    });

    it("keeps what the author types", () => {
      const { result, rerender } = renderHook(
        ({ title }) => useTitleField(title, vi.fn()),
        { initialProps: { title: "Quiz" } },
      );

      act(() => result.current.onFocus());
      act(() => result.current.onChange(type("Mój")));
      rerender({ title: "Wczytany" });

      expect(result.current.value).toBe("Mój");
    });
  });
});
