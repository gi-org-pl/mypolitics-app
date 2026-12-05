const channels = (color: string) =>
  [1, 3, 5].map((start) => Number.parseInt(color.slice(start, start + 2), 16));

// Two colours of 6 hex digits mixed: `share` of the second in the first (0
// is the first, 1 the second), as 6 lower-case hex digits.
export const mixColors = (first: string, second: string, share: number) => {
  const to = channels(second);

  return `#${channels(first)
    .map((value, index) =>
      Math.round(value * (1 - share) + to[index] * share)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
};
