import { toLongHex } from "./toLongHex";

const toChannels = (color: string): number[] =>
  [1, 3, 5].map((start) => Number.parseInt(color.slice(start, start + 2), 16));

const toHexChannel = (channel: number): string =>
  Math.round(Math.min(255, Math.max(0, channel)))
    .toString(16)
    .padStart(2, "0");

// A flat colour between two hex colours, channel by channel: share 0 is the
// first, 1 the second. Written as 6 lower-case hex digits. Undefined when
// either is not a 3 or 6 digit hex colour.
export const mixColors = (
  first: string,
  second: string,
  share: number,
): string | undefined => {
  const from = toLongHex(first);
  const to = toLongHex(second);

  if (from === undefined || to === undefined) return undefined;

  const toEnd = toChannels(to);
  const mixed = toChannels(from).map((channel, index) =>
    toHexChannel(channel + (toEnd[index] - channel) * share),
  );

  return `#${mixed.join("")}`;
};
