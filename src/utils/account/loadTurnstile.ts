import { TURNSTILE_SCRIPT_URL } from "@/constants/auth";
import type { TurnstileApi } from "@/types/auth";

let loading: Promise<TurnstileApi> | undefined;

const readApi = (): TurnstileApi | undefined =>
  (window as unknown as { turnstile?: TurnstileApi }).turnstile;

// Cloudflare's Turnstile script, added to the page once, the first time a
// form needs it. A script that did not load is not kept: the next call tries
// again.
export const loadTurnstile = (): Promise<TurnstileApi> => {
  const present = readApi();
  if (present) return Promise.resolve(present);

  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;
    script.onload = () => {
      const api = readApi();
      if (api) {
        resolve(api);
      } else {
        reject(new Error("Turnstile did not start"));
      }
    };
    script.onerror = () => {
      script.remove();
      reject(new Error("Turnstile could not be loaded"));
    };
    document.head.append(script);
  }).catch((error: unknown) => {
    loading = undefined;
    throw error;
  });

  return loading;
};
