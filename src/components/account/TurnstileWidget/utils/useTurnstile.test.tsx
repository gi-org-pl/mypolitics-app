import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { TurnstileApi, TurnstileRenderOptions } from "@/types/auth";
import { loadTurnstile } from "@/utils/account/loadTurnstile";

import { useTurnstile } from "./useTurnstile";

vi.mock("@/utils/account/loadTurnstile", () => ({ loadTurnstile: vi.fn() }));

const createApi = () => {
  const rendered: TurnstileRenderOptions[] = [];
  const api: TurnstileApi = {
    render: vi.fn((_container, options) => {
      rendered.push(options);
      return "widget-1";
    }),
    reset: vi.fn(),
    remove: vi.fn(),
  };

  return { api, rendered };
};

const renderTurnstile = (resetKey = 0) => {
  const callbacks = { onTokenChange: vi.fn(), onUnavailable: vi.fn() };
  const container = document.createElement("div");
  const hook = renderHook(
    ({ key }: { key: number }) => {
      const ref = useTurnstile({
        siteKey: "site-key",
        language: "pl",
        resetKey: key,
        ...callbacks,
      });
      ref.current = container;
      return ref;
    },
    { initialProps: { key: resetKey } },
  );

  return { ...hook, ...callbacks, container };
};

describe("useTurnstile", () => {
  beforeEach(() => {
    vi.mocked(loadTurnstile).mockReset();
  });

  describe("given the script loads", () => {
    it("draws the widget with the key and the language, and passes the token on", async () => {
      const { api, rendered } = createApi();
      vi.mocked(loadTurnstile).mockResolvedValue(api);
      const { onTokenChange, onUnavailable, container } = renderTurnstile();

      await waitFor(() => expect(api.render).toHaveBeenCalled());
      expect(vi.mocked(api.render).mock.calls[0][0]).toBe(container);
      expect(rendered[0]).toMatchObject({
        sitekey: "site-key",
        language: "pl",
      });

      rendered[0].callback("token-1");
      expect(onTokenChange).toHaveBeenLastCalledWith("token-1");

      rendered[0]["expired-callback"]();
      expect(onTokenChange).toHaveBeenLastCalledWith(undefined);
      expect(onUnavailable).not.toHaveBeenCalled();

      rendered[0]["error-callback"]();
      expect(onTokenChange).toHaveBeenLastCalledWith(undefined);
      expect(onUnavailable).toHaveBeenCalledOnce();
    });

    it("resets the widget for a new token when asked", async () => {
      const { api } = createApi();
      vi.mocked(loadTurnstile).mockResolvedValue(api);
      const { rerender, onTokenChange } = renderTurnstile();
      await waitFor(() => expect(api.render).toHaveBeenCalled());

      act(() => rerender({ key: 1 }));

      expect(api.reset).toHaveBeenCalledWith("widget-1");
      expect(onTokenChange).toHaveBeenLastCalledWith(undefined);
    });

    it("removes the widget when it goes away", async () => {
      const { api } = createApi();
      vi.mocked(loadTurnstile).mockResolvedValue(api);
      const { unmount } = renderTurnstile();
      await waitFor(() => expect(api.render).toHaveBeenCalled());

      unmount();

      expect(api.remove).toHaveBeenCalledWith("widget-1");
    });
  });

  describe("given the script cannot be loaded", () => {
    it("says the captcha is unavailable", async () => {
      vi.mocked(loadTurnstile).mockRejectedValue(new Error("offline"));
      const { onUnavailable } = renderTurnstile();

      await waitFor(() => expect(onUnavailable).toHaveBeenCalledOnce());
    });
  });
});
