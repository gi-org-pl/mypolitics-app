// A text of at most `maxLength` characters: a longer one ends at a whole word,
// without the punctuation after it, and with an ellipsis. A single word that
// is too long is cut inside.
export const shortenText = (text: string, maxLength: number): string => {
  const characters = [...text];

  if (characters.length <= maxLength) return text;

  const start = characters.slice(0, maxLength).join("");
  const words = start.slice(0, Math.max(start.lastIndexOf(" "), 0));
  const kept = words || characters.slice(0, maxLength - 1).join("");

  return `${kept.replace(/[\s.,;:!?-]+$/, "")}…`;
};
