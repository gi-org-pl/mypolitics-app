// The width of an average character of the bold text of the card, as a part of
// the size of its font.
const CHARACTER_WIDTH = 0.55;

// About how many lines a text takes in a width, for a card that gets its
// layout before it is on screen.
export const getTextLines = (
  text: string,
  fontSize: number,
  width: number,
): number =>
  Math.max(1, Math.ceil((text.length * fontSize * CHARACTER_WIDTH) / width));
