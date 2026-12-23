import { act, renderHook } from "@testing-library/react";
import type { FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import { useEmailRequestForm } from "./useEmailRequestForm";

const pressEvent = () =>
  ({ preventDefault: vi.fn() }) as unknown as FormEvent<HTMLFormElement>;

describe("useEmailRequestForm", () => {
  describe("given an address that is not one", () => {
    it("says so and sends nothing; typing takes the message away", () => {
      const onSubmit = vi.fn();
      const { result } = renderHook(() =>
        useEmailRequestForm({ isLocked: false, onSubmit }),
      );

      act(() => result.current.setEmail("ala@"));
      act(() => result.current.submit(pressEvent()));

      expect(result.current.issue).toBe("email-malformed");
      expect(onSubmit).not.toHaveBeenCalled();

      act(() => result.current.setEmail("ala@example.com"));

      expect(result.current.issue).toBeUndefined();
    });
  });

  describe("given an address the API refused", () => {
    it("says so until the person types", () => {
      const { result } = renderHook(() =>
        useEmailRequestForm({
          isLocked: false,
          emailIssue: "email-malformed",
          onSubmit: vi.fn(),
        }),
      );

      expect(result.current.issue).toBe("email-malformed");

      act(() => result.current.setEmail("ala@example.com"));

      expect(result.current.issue).toBeUndefined();
    });
  });

  describe("given an address", () => {
    it("sends it without the spaces around it", () => {
      const onSubmit = vi.fn();
      const { result } = renderHook(() =>
        useEmailRequestForm({ isLocked: false, onSubmit }),
      );

      act(() => result.current.setEmail(" ala@example.com "));
      act(() => result.current.submit(pressEvent()));

      expect(onSubmit).toHaveBeenCalledWith("ala@example.com");
    });
  });

  describe("given a request on its way", () => {
    it("does nothing on a press", () => {
      const onSubmit = vi.fn();
      const { result } = renderHook(() =>
        useEmailRequestForm({ isLocked: true, onSubmit }),
      );

      act(() => result.current.setEmail("ala@example.com"));
      act(() => result.current.submit(pressEvent()));

      expect(onSubmit).not.toHaveBeenCalled();
    });
  });
});
