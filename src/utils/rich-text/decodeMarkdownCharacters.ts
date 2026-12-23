const ENTITIES: Record<string, string> = {
  amp: "&",
  gt: ">",
  lt: "<",
  nbsp: "\xA0",
};

const ENCODED = /\\([!-/:-@[-`{-~])|&(amp|gt|lt|nbsp);/g;

// The characters Markdown keeps behind a backslash or as an entity, as they
// were typed. Read in one pass, so a typed entity is not decoded twice.
export const decodeMarkdownCharacters = (text: string): string =>
  text.replace(
    ENCODED,
    (_, escaped?: string, entity = "") => escaped ?? ENTITIES[entity],
  );
