import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";
import { toSafeNextPath } from "@/utils/url/toSafeNextPath";

// Where a Google sign-in comes back to. The API sends the person to the home
// page after Google and takes no return address yet (one is coming), so the
// tab keeps the page to go on to while the browser is away, for as long as a
// sign-in can take. Replacing this with the API's return address changes
// these three functions and the address the sign-in starts at.
export const SIGN_IN_RETURN_KEY = "mypolitics.sign-in-return";
export const SIGN_IN_RETURN_LIFETIME_MS = 15 * 60 * 1000;

export const rememberSignInReturn = (next: string, now = Date.now()): void => {
  getSafeSessionStorage()?.setItem(
    SIGN_IN_RETURN_KEY,
    JSON.stringify({ next, until: now + SIGN_IN_RETURN_LIFETIME_MS }),
  );
};

// The page a sign-in that left the tab is to come back to, if one is
// remembered and not too old. Only a path inside the app is returned.
export const peekSignInReturn = (now = Date.now()): string | undefined => {
  const stored = getSafeSessionStorage()?.getItem(SIGN_IN_RETURN_KEY);

  if (!stored) return undefined;

  try {
    const { next, until } = JSON.parse(stored) as {
      next?: unknown;
      until?: unknown;
    };

    if (typeof next !== "string" || typeof until !== "number") return undefined;

    return until > now ? toSafeNextPath(next) : undefined;
  } catch {
    return undefined;
  }
};

export const forgetSignInReturn = (): void => {
  getSafeSessionStorage()?.removeItem(SIGN_IN_RETURN_KEY);
};
