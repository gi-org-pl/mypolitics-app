import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { EDITOR_LOCAL_NOTICE_STORAGE_KEY } from "@/constants/editor";

import { useLocalNotice } from "./useLocalNotice";

describe("useLocalNotice", () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  describe("given the notice was not closed in this session", () => {
    it("shows it", () => {
      const { result } = renderHook(() => useLocalNotice());

      expect(result.current[0]).toBe(true);
    });
  });

  describe("when it is closed", () => {
    it("hides it and remembers that for the session", () => {
      const { result } = renderHook(() => useLocalNotice());

      act(() => result.current[1]());

      expect(result.current[0]).toBe(false);
      expect(sessionStorage.getItem(EDITOR_LOCAL_NOTICE_STORAGE_KEY)).toBe("1");
      expect(renderHook(() => useLocalNotice()).result.current[0]).toBe(false);
    });
  });
});
