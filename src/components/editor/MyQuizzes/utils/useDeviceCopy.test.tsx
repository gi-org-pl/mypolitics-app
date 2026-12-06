import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useDeviceCopy } from "./useDeviceCopy";

const navigate = vi.fn();

vi.mock("react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-router")>()),
  useNavigate: () => navigate,
}));

const wrapper = ({ children }: { children: ReactNode }) => (
  <MemoryRouter>{children}</MemoryRouter>
);

describe("useDeviceCopy()", () => {
  beforeEach(() => navigate.mockClear());

  describe("when a copy succeeds", () => {
    it("opens the copy in the editor", async () => {
      const copyToDevice = vi.fn().mockResolvedValue("new-draft");
      const { result } = renderHook(() => useDeviceCopy(copyToDevice), {
        wrapper,
      });

      await act(() => result.current.copy("a1"));

      expect(copyToDevice).toHaveBeenCalledWith("a1");
      expect(navigate).toHaveBeenCalledWith("/editor/new-draft");
      expect(result.current.hasFailed).toBe(false);
      expect(result.current.copyingId).toBeUndefined();
    });
  });

  describe.each([
    ["gives no draft", vi.fn().mockResolvedValue(undefined)],
    ["rejects", vi.fn().mockRejectedValue(new Error("offline"))],
  ])("when the copy %s", (_, copyToDevice) => {
    it("stays on the list and says it failed", async () => {
      const { result } = renderHook(() => useDeviceCopy(copyToDevice), {
        wrapper,
      });

      await act(() => result.current.copy("a1"));

      expect(navigate).not.toHaveBeenCalled();
      expect(result.current.hasFailed).toBe(true);
    });
  });

  describe("while a copy is on its way", () => {
    it("names the quiz and takes no second copy", async () => {
      let finish: (id: string) => void = () => undefined;
      const copyToDevice = vi.fn(
        () =>
          new Promise<string>((resolve) => {
            finish = resolve;
          }),
      );
      const { result } = renderHook(() => useDeviceCopy(copyToDevice), {
        wrapper,
      });

      let first: Promise<void> = Promise.resolve();
      act(() => {
        first = result.current.copy("a1");
      });
      expect(result.current.copyingId).toBe("a1");

      await act(() => result.current.copy("a2"));
      expect(copyToDevice).toHaveBeenCalledTimes(1);

      await act(async () => {
        finish("d");
        await first;
      });
      expect(result.current.copyingId).toBeUndefined();
    });
  });
});
