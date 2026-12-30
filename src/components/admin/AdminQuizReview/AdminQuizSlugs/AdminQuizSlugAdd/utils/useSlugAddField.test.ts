import { act, renderHook } from "@testing-library/react";
import type { FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import type { AdminQuizSlugAddProps } from "../AdminQuizSlugAdd.types";
import { useSlugAddField } from "./useSlugAddField";

const submitEvent = () =>
  ({ preventDefault: vi.fn() }) as unknown as FormEvent<HTMLFormElement>;

const setup = (props: Partial<AdminQuizSlugAddProps> = {}) => {
  const onAdd = vi.fn(async () => true);
  const hook = renderHook(() =>
    useSlugAddField({
      slugs: [],
      isSaving: false,
      onAdd,
      ...props,
    }),
  );

  return { ...hook, onAdd: props.onAdd ?? onAdd };
};

describe("useSlugAddField()", () => {
  describe("at the start", () => {
    it("is empty, which cannot be added", () => {
      const { result } = setup();

      expect(result.current.value).toBe("");
      expect(result.current.problem).toBe("empty");
    });
  });

  describe("when text is typed", () => {
    it("keeps it in lower case and says what keeps it from being added", () => {
      const { result } = setup();

      act(() => result.current.change("Zła Nazwa"));

      expect(result.current.value).toBe("zła nazwa");
      expect(result.current.problem).toBe("format");
      expect(result.current.problemMessage).toBeDefined();
    });
  });

  describe("when a slug that can be added is submitted", () => {
    it("sends it trimmed and empties the field once it is kept", async () => {
      const { result, onAdd } = setup();
      const event = submitEvent();

      act(() => result.current.change(" deszcz "));
      await act(async () => result.current.submit(event));

      expect(event.preventDefault).toHaveBeenCalled();
      expect(onAdd).toHaveBeenCalledWith("deszcz");
      expect(result.current.value).toBe("");
    });
  });

  describe("when the API refuses the slug", () => {
    it("keeps the text to be corrected", async () => {
      const { result } = setup({ onAdd: vi.fn(async () => false) });

      act(() => result.current.change("woda"));
      await act(async () => result.current.submit(submitEvent()));

      expect(result.current.value).toBe("woda");
    });
  });

  describe("when a slug that cannot be added is submitted", () => {
    it("sends nothing", async () => {
      const { result, onAdd } = setup({ slugs: ["woda"] });

      act(() => result.current.change("woda"));
      await act(async () => result.current.submit(submitEvent()));

      expect(result.current.problem).toBe("duplicate");
      expect(onAdd).not.toHaveBeenCalled();
    });
  });

  describe("when a save runs", () => {
    it("sends nothing", async () => {
      const { result, onAdd } = setup({ isSaving: true });

      act(() => result.current.change("woda"));
      await act(async () => result.current.submit(submitEvent()));

      expect(onAdd).not.toHaveBeenCalled();
    });
  });
});
