import { act, renderHook } from "@testing-library/react";
import type { FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import type { MfaMethod } from "../MfaCodeForm.types";
import { useMfaCodeForm } from "./useMfaCodeForm";

const pressEvent = () =>
  ({ preventDefault: vi.fn() }) as unknown as FormEvent<HTMLFormElement>;

const renderForm = (method: MfaMethod, isLocked = false) => {
  const onSubmit = vi.fn();
  const hook = renderHook(
    ({ current }: { current: MfaMethod }) =>
      useMfaCodeForm({ method: current, isLocked, onSubmit }),
    { initialProps: { current: method } },
  );

  return { ...hook, onSubmit };
};

describe("useMfaCodeForm", () => {
  describe("given the app's code with a space in the middle", () => {
    it("sends the six digits", () => {
      const { result, onSubmit } = renderForm("app");

      act(() => result.current.setCode("482 913"));
      act(() => result.current.submit(pressEvent()));

      expect(onSubmit).toHaveBeenCalledWith({ code: "482913" });
    });
  });

  describe("given an app's code that is not six digits", () => {
    it("says so and sends nothing", () => {
      const { result, onSubmit } = renderForm("app");

      act(() => result.current.setCode("4829"));
      act(() => result.current.submit(pressEvent()));

      expect(result.current.issue).toBe("app-code-malformed");
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("given a recovery code", () => {
    it("sends it without the spaces around it", () => {
      const { result, onSubmit } = renderForm("recovery");

      act(() => result.current.setCode(" k7d2m-qx4tp "));
      act(() => result.current.submit(pressEvent()));

      expect(onSubmit).toHaveBeenCalledWith({ recoveryCode: "k7d2m-qx4tp" });
    });

    it("asks for one when the field is empty", () => {
      const { result, onSubmit } = renderForm("recovery");

      act(() => result.current.submit(pressEvent()));

      expect(result.current.issue).toBe("recovery-code-missing");
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("when the person types after a message", () => {
    it("takes the message away", () => {
      const { result } = renderForm("app");

      act(() => result.current.submit(pressEvent()));
      act(() => result.current.setCode("4"));

      expect(result.current.issue).toBeUndefined();
    });
  });

  describe("when the kind of code changes", () => {
    it("empties the field", () => {
      const { result, rerender } = renderForm("app");

      act(() => result.current.setCode("123"));
      rerender({ current: "recovery" });

      expect(result.current.code).toBe("");
    });
  });

  describe("given a code on its way", () => {
    it("does nothing on a press", () => {
      const { result, onSubmit } = renderForm("app", true);

      act(() => result.current.setCode("123456"));
      act(() => result.current.submit(pressEvent()));

      expect(onSubmit).not.toHaveBeenCalled();
    });
  });
});
