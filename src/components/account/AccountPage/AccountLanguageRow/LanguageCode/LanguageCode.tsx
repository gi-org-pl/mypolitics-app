import type { LanguageCodeProps } from "./LanguageCode.types";

// A language in the segmented choice: its code on the screen, its name for
// a screen reader, which would spell the code out letter by letter.
export const LanguageCode = ({ code, name }: LanguageCodeProps) => (
  <>
    <span aria-hidden="true">{code}</span>
    <span className="sr-only">{name}</span>
  </>
);
