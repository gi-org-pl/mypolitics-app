// The text before its last word, with the space between them, and the word.
export const splitLastWord = (text: string): [string, string] => {
  const start = text.trimEnd().lastIndexOf(" ") + 1;

  return [text.slice(0, start), text.slice(start)];
};
