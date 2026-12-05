// Relative import: this file also reaches the config of React Router, which
// does not resolve the `@` alias.
import { toWebAddress } from "./toWebAddress";

// The origin of a web address - its scheme, host and port, with no path and
// no trailing slash - or nothing when the value is not a web address.
export const toOrigin = (address?: string | null): string | undefined => {
  const webAddress = toWebAddress(address);

  return webAddress === undefined ? undefined : new URL(webAddress).origin;
};
