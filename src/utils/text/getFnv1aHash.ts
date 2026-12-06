// The offset basis and the prime of 32-bit FNV-1a.
const FNV_OFFSET_BASIS = 0x81_1c_9d_c5;
const FNV_PRIME = 0x01_00_01_93;

// A text as one unsigned 32-bit number (FNV-1a over its UTF-16 code units):
// the same in every browser, on the server and in the prerender.
export const getFnv1aHash = (text: string): number => {
  let hash = FNV_OFFSET_BASIS;

  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, FNV_PRIME);
  }

  return hash >>> 0;
};
