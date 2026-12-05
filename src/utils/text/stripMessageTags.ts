// A translated message as plain text: the numbered tags a message marks its
// parts with (<0>...</0>) are dropped and their text is kept.
export const stripMessageTags = (message: string): string =>
  message.replace(/<\/?\d+>/g, "");
