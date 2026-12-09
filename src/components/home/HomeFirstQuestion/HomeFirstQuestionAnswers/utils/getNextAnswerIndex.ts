// The answer a key moves the focus to in a radio group of `count` answers:
// the arrows go one along, round the ends, Home and End to the first and the
// last. Any other key moves nothing.
export const getNextAnswerIndex = (
  key: string,
  index: number,
  count: number,
): number | undefined => {
  if (count === 0) return undefined;

  switch (key) {
    case "ArrowRight":
    case "ArrowDown":
      return (index + 1) % count;
    case "ArrowLeft":
    case "ArrowUp":
      return (index - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return undefined;
  }
};
