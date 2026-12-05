// Whether a text is missing or holds only spaces.
export const isBlank = (text: string | undefined): boolean => !text?.trim();
