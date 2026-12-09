import { useEffect, useRef } from "react";
import type { TurnstileApi } from "@/types/auth";
import { loadTurnstile } from "@/utils/account/loadTurnstile";

interface TurnstileOptions {
  siteKey: string;
  language: string;
  resetKey: number; // a new value asks for a new token
  onTokenChange: (token: string | undefined) => void;
  onUnavailable: () => void; // the script could not be loaded, or the widget failed
}

// Draws Cloudflare's widget into the returned element and passes its token
// on: a token when the check passed, nothing when it expired or failed - a
// failure also says the captcha is unavailable. A
// new resetKey resets the widget - a token is good for one request only -
// and the widget is removed with the element.
export const useTurnstile = ({
  siteKey,
  language,
  resetKey,
  onTokenChange,
  onUnavailable,
}: TurnstileOptions) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widget = useRef<{ api: TurnstileApi; id: string }>(undefined);
  const callbacks = useRef({ onTokenChange, onUnavailable });
  callbacks.current = { onTokenChange, onUnavailable };

  useEffect(() => {
    let isCurrent = true;

    loadTurnstile().then(
      (api) => {
        const container = containerRef.current;
        if (!isCurrent || !container) return;

        const id = api.render(container, {
          sitekey: siteKey,
          language,
          callback: (token) => callbacks.current.onTokenChange(token),
          "expired-callback": () => callbacks.current.onTokenChange(undefined),
          // An error after the script loaded (a blocked challenge, no
          // network) leaves no token: the card says the captcha is not
          // working, instead of a button that stays disabled in silence.
          "error-callback": () => {
            callbacks.current.onTokenChange(undefined);
            callbacks.current.onUnavailable();
          },
        });
        widget.current = { api, id };
      },
      () => {
        if (isCurrent) callbacks.current.onUnavailable();
      },
    );

    return () => {
      isCurrent = false;
      widget.current?.api.remove(widget.current.id);
      widget.current = undefined;
    };
  }, [siteKey, language]);

  const lastResetKey = useRef(resetKey);
  useEffect(() => {
    if (lastResetKey.current === resetKey) return;
    lastResetKey.current = resetKey;
    callbacks.current.onTokenChange(undefined);
    widget.current?.api.reset(widget.current.id);
  }, [resetKey]);

  return containerRef;
};
