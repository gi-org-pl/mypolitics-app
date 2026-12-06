// An emoji as the avatar string writes it: its code points in lower-case
// hexadecimal joined by "-" - skin tones, the zero-width joiner and
// variation selectors included ("🇵🇱" is "1f1f5-1f1f1").
export const toEmojiCodePoints = (emoji: string) =>
  Array.from(emoji, (character) =>
    Number(character.codePointAt(0)).toString(16),
  ).join("-");
