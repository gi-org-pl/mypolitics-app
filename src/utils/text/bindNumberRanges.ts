// Keeps a range of numbers, such as 2018–2030, on one line: a browser may
// otherwise break it after the dash.
export const bindNumberRanges = (text: string): string =>
  text.replace(/(\d)–(?=\d)/g, "$1⁠–⁠");
