import { ORIENTATION_KINDS } from "@/constants/quiz-draft";
import type { OrientationKindDefinition } from "@/types/quiz-draft";

import { toOrientationKind } from "./toOrientationKind";

// Orientations in groups by kind, for lists and filters: the kinds in the
// order of their table, each with its orientations by position. A kind with
// no orientation is left out - the form still offers every kind. An
// orientation of an unknown kind goes with `other`.
export const groupOrientationsByKind = <
  Item extends { kind: string; position: number },
>(
  orientations: readonly Item[],
  kinds: Record<string, OrientationKindDefinition> = ORIENTATION_KINDS,
): { kind: string; orientations: Item[] }[] =>
  Object.keys(kinds)
    .map((kind) => ({
      kind,
      orientations: orientations
        .filter(
          (orientation) => toOrientationKind(orientation.kind, kinds) === kind,
        )
        .sort((a, b) => a.position - b.position),
    }))
    .filter(({ orientations: inKind }) => inKind.length > 0);
