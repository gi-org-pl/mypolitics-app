import { act, renderHook } from "@testing-library/react";
import type { FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import { usePasswordSignInForm } from "./usePasswordSignInForm";

const pressEvent = () =>
  ({ preventDefault: vi.fn() }) as unknown as FormEvent<HTMLFormElement>;

describe("usePasswordSignInForm", () => {
  describe("given empty fields", () => {
    it("finds both missing and sends nothing", () => {
      const onSubmit = vi.fn();
      const { result } = renderHook(() =>
        usePasswordSignInForm({ isLocked: false, onSubmit }),
      );

      act(() => result.current.submit(pressEvent()));

      expect(result.current.issues).toEqual({
        email: "email-missing",
        password: "password-missing",
      });
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("given a field with a message", () => {
    it("takes the message away when the person types", () => {
      const { result } = renderHook(() =>
        usePasswordSignInForm({ isLocked: false, onSubmit: vi.fn() }),
      );

      act(() => result.current.submit(pressEvent()));
      act(() => result.current.setEmail("ala"));

      expect(result.current.issues.email).toBeUndefined();
      expect(result.current.issues.password).toBe("password-missing");

      act(() => result.current.setPassword("x"));

      expect(result.current.issues.password).toBeUndefined();
    });
  });

  describe("given an address the API refused", () => {
    it("says so until the person types", () => {
      const { result } = renderHook(() =>
        usePasswordSignInForm({
          isLocked: false,
          emailIssue: "email-malformed",
          onSubmit: vi.fn(),
        }),
      );

      expect(result.current.issues).toEqual({ email: "email-malformed" });

      act(() => result.current.setEmail("ala@example.com"));

      expect(result.current.issues.email).toBeUndefined();
    });
  });

  describe("given an address and a password", () => {
    it("hands them out, the address without the spaces around it", () => {
      const onSubmit = vi.fn();
      const { result } = renderHook(() =>
        usePasswordSignInForm({ isLocked: false, onSubmit }),
      );

      act(() => {
        result.current.setEmail(" ala.nowak@example.com ");
        result.current.setPassword(" sekret ");
      });
      act(() => result.current.submit(pressEvent()));

      expect(onSubmit).toHaveBeenCalledWith({
        email: "ala.nowak@example.com",
        password: " sekret ",
      });
    });
  });

  describe("given a sign-in on its way", () => {
    it("does nothing on a press", () => {
      const onSubmit = vi.fn();
      const { result } = renderHook(() =>
        usePasswordSignInForm({ isLocked: true, onSubmit }),
      );

      act(() => result.current.submit(pressEvent()));

      expect(result.current.issues).toEqual({});
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });
});
