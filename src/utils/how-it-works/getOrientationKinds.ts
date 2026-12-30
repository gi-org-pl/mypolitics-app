import type { OrientationKind } from "@/types/how-it-works";
import type { Orientation, OrientationType } from "@/types/orientation";

// Orientations by their type, in the order the types come in.
export const getOrientationKinds = (
  orientations: readonly Orientation[],
): OrientationKind[] => {
  const kinds = new Map<OrientationType, OrientationKind>();

  for (const orientation of orientations) {
    const { type } = orientation;
    const kind = kinds.get(type) ?? { type, orientations: [] };

    kind.orientations.push(orientation);
    kinds.set(type, kind);
  }

  return [...kinds.values()];
};
