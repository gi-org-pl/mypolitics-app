import type { OrientationForms } from "@/types/orientation";

// The masculine and feminine form of a name or an image, or none when the
// orientation has neither.
export const toForms = (
  masculine?: string,
  feminine?: string,
): OrientationForms | undefined =>
  masculine || feminine ? { masculine, feminine } : undefined;
