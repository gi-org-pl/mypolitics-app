const CODE_POINT = /^[0-9a-f]{1,6}$/;
const LAST_CODE_POINT = 0x10_ff_ff;
const SURROGATES = { first: 0xd8_00, last: 0xdf_ff };

// The emoji an avatar string's code points spell, or nothing when they are
// not a sequence of valid code points (empty, not lower-case hexadecimal,
// beyond Unicode or a lone surrogate).
export const readEmojiCodePoints = (text: string | undefined) => {
  const parts = text?.split("-") ?? [];
  const codePoints = parts.map((part) =>
    CODE_POINT.test(part) ? Number.parseInt(part, 16) : Number.NaN,
  );
  const isValid = (codePoint: number) =>
    codePoint > 0 &&
    codePoint <= LAST_CODE_POINT &&
    (codePoint < SURROGATES.first || codePoint > SURROGATES.last);

  return codePoints.length > 0 && codePoints.every(isValid)
    ? String.fromCodePoint(...codePoints)
    : undefined;
};
