import {
  FALLBACK_ORIENTATION_KIND,
  ORIENTATION_KINDS,
} from "@/constants/quiz-draft";
import type { OrientationKindDefinition } from "@/types/quiz-draft";

// The kind an orientation is shown as. A kind the table does not know - one
// saved by a newer app - is shown as `other`; the stored kind is not changed.
export const toOrientationKind = (
  kind: string,
  kinds: Record<string, OrientationKindDefinition> = ORIENTATION_KINDS,
): string => (Object.hasOwn(kinds, kind) ? kind : FALLBACK_ORIENTATION_KIND);
