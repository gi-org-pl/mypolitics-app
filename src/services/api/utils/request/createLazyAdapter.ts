import type { AxiosAdapter } from "axios";

// An adapter that is loaded on the first request and then answers every
// request. Requests made while it loads wait for it. A load that fails fails
// its requests, and the next request tries again.
export const createLazyAdapter = (
  load: () => Promise<AxiosAdapter>,
): AxiosAdapter => {
  let adapter: Promise<AxiosAdapter> | undefined;

  return async (config) => {
    adapter ??= load().catch((error: unknown) => {
      adapter = undefined;

      throw error;
    });

    return (await adapter)(config);
  };
};
