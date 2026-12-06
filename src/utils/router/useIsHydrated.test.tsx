import { act, renderHook } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { useIsHydrated } from "./useIsHydrated";

const Probe = () => <p>{useIsHydrated() ? "hydrated" : "prerendered"}</p>;

describe("useIsHydrated()", () => {
  describe("given the page rendered to HTML", () => {
    it("is false", () => {
      expect(renderToString(<Probe />)).toContain("prerendered");
    });
  });

  describe("given a render in the browser, as on a page opened inside the app", () => {
    it("is true", () => {
      const { result } = renderHook(() => useIsHydrated());

      expect(result.current).toBe(true);
    });
  });

  describe("when the browser hydrates the HTML", () => {
    it("matches the HTML first and becomes true after", async () => {
      const container = document.createElement("div");
      const onRecoverableError = vi.fn();

      container.innerHTML = renderToString(<Probe />);
      document.body.append(container);

      const root = await act(async () =>
        hydrateRoot(container, <Probe />, { onRecoverableError }),
      );

      expect(container).toHaveTextContent("hydrated");
      expect(container).not.toHaveTextContent("prerendered");
      expect(onRecoverableError).not.toHaveBeenCalled();

      act(() => root.unmount());
      container.remove();
    });
  });
});
