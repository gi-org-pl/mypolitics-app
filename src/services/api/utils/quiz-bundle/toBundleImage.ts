import { safely } from "@/utils/function/safely";
import { toLegacyIconId } from "@/utils/orientation-icon/toLegacyIconId";
import { toOwnImageUrl } from "@/utils/url/toOwnImageUrl";

const toBundleImageUrl = (image: string): string =>
  toLegacyIconId(image) ?? toOwnImageUrl(image) ?? image;

// An image of a quiz as a bundle holds it: an old icon of the identity quiz
// as the id of the icon of the set it stands for (`toLegacyIconId`), and an
// image of one of the quiz image stores as its address on the app's own
// image host (`toOwnImageUrl`), the way the app draws both. A packed image -
// JSON with an image per form of the name (`{"m": …, "f": …}`) - has each
// image rewritten and is packed again as the API holds it. Anything else -
// an icon id, an emoji, an image of another site - and null stay as they
// are.
export const toBundleImage = (image: string | null): string | null => {
  if (image === null) return null;

  const packed: unknown = image.trim().startsWith("{")
    ? safely(() => JSON.parse(image), undefined)
    : undefined;

  if (typeof packed !== "object" || packed === null || Array.isArray(packed)) {
    return toBundleImageUrl(image);
  }

  return JSON.stringify(
    Object.fromEntries(
      Object.entries(packed).map(([key, value]) => [
        key,
        typeof value === "string" ? toBundleImageUrl(value) : value,
      ]),
    ),
    null,
    2,
  );
};
