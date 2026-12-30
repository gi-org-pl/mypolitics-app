// Every short set of signs twice: by the address the app shows it at, and as a
// data address.
const ADDRESSES = import.meta.glob<string>(
  "/src/assets/images/funding/*-short-set.png",
  { query: "?url", import: "default", eager: true },
);
const DATA = import.meta.glob<string>(
  "/src/assets/images/funding/*-short-set.png",
  { query: "?inline", import: "default", eager: true },
);

// A short set of signs (`FUNDING_MARKS`) as a data address, for an image drawn
// outside the browser, where an address of the site cannot be fetched. Without
// its file the build stops: an image with no marking must not pass unnoticed.
// Only code that runs at build time may use it; it carries the whole files.
export const getFundingSetData = (address: string): string => {
  const path = Object.keys(ADDRESSES).find((key) => ADDRESSES[key] === address);

  if (!path) throw new Error(`No short set of signs at ${address}`);

  return DATA[path];
};
