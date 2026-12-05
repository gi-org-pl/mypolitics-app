// A text without the pair of quotes around it, double or single. A text
// that is not wrapped in one matching pair stays as it is.
export const unquote = (text: string): string =>
  /^(["']).*\1$/s.test(text) ? text.slice(1, -1) : text;
