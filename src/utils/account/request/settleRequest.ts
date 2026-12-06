import type { AccountRequestFailure } from "@/types/auth";

// A call of the account client that could not even be made - its code did
// not download - ends like a failed request instead of rejecting, so a form
// never waits for ever.
export const settleRequest = async <T>(
  call: () => Promise<T>,
): Promise<T | AccountRequestFailure> => {
  try {
    return await call();
  } catch {
    return { kind: "failed" };
  }
};
