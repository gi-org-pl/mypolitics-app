import { act, renderHook } from "@testing-library/react";
import type { FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import { useNewPasswordForm } from "./useNewPasswordForm";

const pressEvent = () =>
  ({ preventDefault: vi.fn() }) as unknown as FormEvent<HTMLFormElement>;

const renderForm = (isLocked = false) => {
  const onSubmit = vi.fn();
  const hook = renderHook(() => useNewPasswordForm({ isLocked, onSubmit }));

  return { ...hook, onSubmit };
};

describe("useNewPasswordForm", () => {
  describe("given a password shorter than 12 characters", () => {
    it("says so and sends nothing", () => {
      const { result, onSubmit } = renderForm();

      act(() => result.current.setPassword("krótkie"));
      act(() => result.current.submit(pressEvent()));

      expect(result.current.issue).toBe("password-too-short");
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("given a password longer than 128 characters", () => {
    it("says so", () => {
      const { result } = renderForm();

      act(() => result.current.setPassword("a".repeat(129)));
      act(() => result.current.submit(pressEvent()));

      expect(result.current.issue).toBe("password-too-long");
    });
  });

  describe("given a good password", () => {
    it("hands it out as typed", () => {
      const { result, onSubmit } = renderForm();

      act(() => result.current.setPassword(" a-long-password "));
      act(() => result.current.submit(pressEvent()));

      expect(onSubmit).toHaveBeenCalledWith(" a-long-password ");
    });
  });

  describe("when the person types after a message", () => {
    it("takes the message away", () => {
      const { result } = renderForm();

      act(() => result.current.submit(pressEvent()));
      act(() => result.current.setPassword("a"));

      expect(result.current.issue).toBeUndefined();
    });
  });

  describe("given a save on its way", () => {
    it("does nothing on a press", () => {
      const { result, onSubmit } = renderForm(true);

      act(() => result.current.setPassword("a-long-password"));
      act(() => result.current.submit(pressEvent()));

      expect(onSubmit).not.toHaveBeenCalled();
    });
  });
});
