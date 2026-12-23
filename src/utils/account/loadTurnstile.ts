import {
  TURNSTILE_SCRIPT_TIMEOUT_MS,
  TURNSTILE_SCRIPT_URL,
} from "@/constants/auth";
import type { TurnstileApi } from "@/types/auth";

let loading: Promise<TurnstileApi> | undefined;

const readApi = (): TurnstileApi | undefined =>
  (window as unknown as { turnstile?: TurnstileApi }).turnstile;

// Cloudflare's Turnstile script, added to the page once, the first time a
// form needs it. A script that did not load, or not in time, is not kept: the
// next call tries again. One that arrives late still puts the API on the page
// for the calls after it; the script of a second try keeps that API.
export const loadTurnstile = (): Promise<TurnstileApi> => {
  const present = readApi();
  if (present) return Promise.resolve(present);

  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;
    const giveUp = () => {
      clearTimeout(timer);
      script.remove();
      reject(new Error("Turnstile could not be loaded"));
    };
    const timer = setTimeout(giveUp, TURNSTILE_SCRIPT_TIMEOUT_MS);
    script.onload = () => {
      clearTimeout(timer);
      const api = readApi();
      if (api) {
        resolve(api);
      } else {
        reject(new Error("Turnstile did not start"));
      }
    };
    script.onerror = giveUp;
    document.head.append(script);
  }).catch((error: unknown) => {
    loading = undefined;
    throw error;
  });

  return loading;
};
