// Cuts a text around its ranges of numbers, such as 2018–2030, so that each
// can be kept on one line without a character added to the text: every second
// part is a range.
export const splitNumberRanges = (text: string): string[] =>
  text.split(/(\d+–\d+)/);
