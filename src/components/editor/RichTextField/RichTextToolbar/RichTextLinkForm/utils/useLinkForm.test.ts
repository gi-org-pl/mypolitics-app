import { act, renderHook } from "@testing-library/react";
import type { FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import { useLinkForm } from "./useLinkForm";

const submitEvent = () => ({ preventDefault: vi.fn() }) as unknown as FormEvent;

describe("useLinkForm()", () => {
  describe("given the link's address", () => {
    it("starts with it", () => {
      expect(
        renderHook(() => useLinkForm("https://x.pl", vi.fn())).result.current
          .address,
      ).toBe("https://x.pl");
    });
  });

  describe("when an address that is not https is submitted", () => {
    it("refuses it until the address is typed again", () => {
      const onSave = vi.fn();
      const { result } = renderHook(() => useLinkForm("", onSave));

      act(() => result.current.change("http://x.pl"));
      act(() => result.current.submit(submitEvent()));
      expect(result.current.isRefused).toBe(true);
      expect(onSave).not.toHaveBeenCalled();

      act(() => result.current.change("https://x.pl"));
      expect(result.current.isRefused).toBe(false);
    });
  });

  describe("when an https address is submitted", () => {
    it("saves it without the space around it", () => {
      const onSave = vi.fn();
      const { result } = renderHook(() => useLinkForm("", onSave));

      act(() => result.current.change("  https://x.pl  "));
      act(() => result.current.submit(submitEvent()));

      expect(onSave).toHaveBeenCalledWith("https://x.pl");
    });
  });
});
