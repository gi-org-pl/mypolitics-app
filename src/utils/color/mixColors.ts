// Two colours of 6 hex digits mixed: `share` of the second in the first (0
// is the first, 1 the second), as 6 lower-case hex digits.
export const mixColors = (first: string, second: string, share: number) =>
  `#${[1, 3, 5]
    .map((start) => {
      const from = Number.parseInt(first.slice(start, start + 2), 16);
      const to = Number.parseInt(second.slice(start, start + 2), 16);

      return Math.round(from * (1 - share) + to * share)
        .toString(16)
        .padStart(2, "0");
    })
    .join("")}`;
