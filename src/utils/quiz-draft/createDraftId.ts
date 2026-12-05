// A new identifier for anything in a quiz draft: a lower-case UUID v4, the
// form the API stores and compares identifiers in.
export const createDraftId = (): string => crypto.randomUUID().toLowerCase();
