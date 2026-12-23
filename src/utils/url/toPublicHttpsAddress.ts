import { isHttpsAddress } from "./isHttpsAddress";

const MAX_ADDRESS_LENGTH = 2048;

// Labels of letters, digits and inner hyphens, then a top-level domain. The
// host of a parsed address is in ASCII already.
const PUBLIC_HOST_PATTERN =
  /^(?:[\da-z](?:[\da-z-]{0,61}[\da-z])?\.)+(?:[a-z]{2,63}|xn--[\da-z-]+)$/;
const WELL_WRITTEN_PATTERN =
  /^https:\/\/[^\s"#%/<>?@\\]+(?:[#/?][^\s"<>\\]*)?$/i;

// A text as an address the API takes for an orientation: https, on a host
// with a domain (not a single word, no underscore), of a limited length. An
// address written loosely that browsers still read, like one with a space in
// its path, is given back the way they read it. Anything else is none.
export const toPublicHttpsAddress = (value: string): string | undefined => {
  const text = value.trim();

  if (!isHttpsAddress(text)) return undefined;

  const { hostname, href } = new URL(text);
  const address = WELL_WRITTEN_PATTERN.test(text) ? text : href;

  return PUBLIC_HOST_PATTERN.test(hostname) &&
    address.length <= MAX_ADDRESS_LENGTH
    ? address
    : undefined;
};
