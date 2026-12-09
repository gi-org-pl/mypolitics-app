// A colour of 6 hex digits with each channel multiplied by `factor`: below 1
// darker, above 1 lighter, a channel never past full. In lower-case hex.
export const shadeColor = (color: string, factor: number) =>
  `#${[1, 3, 5]
    .map((start) =>
      Math.min(
        255,
        Math.round(Number.parseInt(color.slice(start, start + 2), 16) * factor),
      )
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
