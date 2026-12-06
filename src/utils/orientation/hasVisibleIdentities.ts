import type { OrientationBase } from "@/types/orientation";

// Whether a quiz can give an identity: it has an identity that is not
// hidden.
export const hasVisibleIdentities = (
  orientations: readonly Pick<OrientationBase, "type" | "isHidden">[],
): boolean =>
  orientations.some(({ type, isHidden }) => type === "identity" && !isHidden);
