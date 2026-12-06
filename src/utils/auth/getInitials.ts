// The initials an avatar shows: the first letter of the first word and the
// first letter of the last word of the name, in capitals ("Anna Maria
// Kowalska" - "AK"), or the first letter alone for a one-word name. Never
// more than two letters.
export const getInitials = (name: string): string => {
  const words = name.trim().split(/\s+/u).filter(Boolean);
  const edges = words.length > 1 ? [words[0], words[words.length - 1]] : words;

  return edges.map((word) => Array.from(word)[0].toLocaleUpperCase()).join("");
};
