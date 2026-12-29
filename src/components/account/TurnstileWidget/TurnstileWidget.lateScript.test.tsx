import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  TURNSTILE_SCRIPT_TIMEOUT_MS,
  TURNSTILE_SCRIPT_URL,
} from "@/constants/auth";
import type { TurnstileApi } from "@/types/auth";

import { TurnstileWidget } from "./TurnstileWidget";

const getScript = () =>
  [...document.head.querySelectorAll("script")].find(
    (script) => script.src === TURNSTILE_SCRIPT_URL,
  );

const renderWidget = () => {
  const onTokenChange = vi.fn();
  const onUnavailable = vi.fn();
  const { unmount } = render(
    <TurnstileWidget
      siteKey="site-key"
      language="pl"
      resetKey={0}
      onTokenChange={onTokenChange}
      onUnavailable={onUnavailable}
    />,
  );
  return { onTokenChange, onUnavailable, unmount };
};

describe("TurnstileWidget", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    getScript()?.remove();
    Reflect.deleteProperty(window, "turnstile");
  });

  describe("given the script answers only after the form was opened again", () => {
    it("draws one widget and keeps its token", async () => {
      const api = {
        render: vi.fn<TurnstileApi["render"]>().mockReturnValue("widget-1"),
        reset: vi.fn(),
        remove: vi.fn(),
      };
      const first = renderWidget();
      const lateScript = getScript();
      await act(() => vi.advanceTimersByTimeAsync(TURNSTILE_SCRIPT_TIMEOUT_MS));
      expect(first.onUnavailable).toHaveBeenCalledTimes(1);
      first.unmount();

      const second = renderWidget();
      const script = getScript();
      Object.assign(window, { turnstile: api });
      await act(async () => {
        lateScript?.dispatchEvent(new Event("load"));
        script?.dispatchEvent(new Event("load"));
      });
      api.render.mock.calls[0][1].callback("token");
      await act(() => vi.advanceTimersByTimeAsync(TURNSTILE_SCRIPT_TIMEOUT_MS));

      expect(api.render).toHaveBeenCalledTimes(1);
      expect(api.remove).not.toHaveBeenCalled();
      expect(second.onTokenChange.mock.calls).toEqual([["token"]]);
      expect(second.onUnavailable).not.toHaveBeenCalled();
    });
  });
});
