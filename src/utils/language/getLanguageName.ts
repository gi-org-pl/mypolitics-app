// The name of a language, by its code, in the language of the interface:
// "angielski" for "en" in Polish. A code the browser cannot name is
// returned as it is.
export const getLanguageName = (code: string, locale: string) => {
  try {
    return (
      new Intl.DisplayNames([locale], {
        type: "language",
        fallback: "none",
      }).of(code) ?? code
    );
  } catch {
    return code;
  }
};
