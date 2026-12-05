// Whether a text is a whole https address. Anything else - another protocol,
// a relative path or text that is not an address - is not.
export const isHttpsAddress = (value: string): boolean => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};
