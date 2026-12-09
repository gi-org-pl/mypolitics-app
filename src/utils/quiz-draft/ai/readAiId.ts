// An id as a reply writes it: a text that is not blank, or a whole number,
// both read as text ("q3", 3). Anything else is no id.
export const readAiId = (value: unknown): string | undefined => {
  if (typeof value === "string") return value.trim() || undefined;
  if (typeof value === "number" && Number.isInteger(value)) {
    return String(value);
  }

  return undefined;
};
