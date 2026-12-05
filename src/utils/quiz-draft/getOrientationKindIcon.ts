import {
  FALLBACK_ORIENTATION_KIND_ICON,
  ORIENTATION_KIND_ICONS,
} from "@/constants/orientation-kind-icons";
import { ORIENTATION_KINDS } from "@/constants/quiz-draft";
import type { OrientationKindDefinition } from "@/types/quiz-draft";

import { toOrientationKind } from "./toOrientationKind";

// The address of a kind's icon: the icon its row names, or the fallback
// when the kind or its icon is unknown.
export const getOrientationKindIcon = (
  kind: string,
  kinds: Record<string, OrientationKindDefinition> = ORIENTATION_KINDS,
  icons: Record<string, string> = ORIENTATION_KIND_ICONS,
): string => {
  const icon = kinds[toOrientationKind(kind, kinds)]?.icon;

  return icon !== undefined && Object.hasOwn(icons, icon)
    ? icons[icon]
    : icons[FALLBACK_ORIENTATION_KIND_ICON];
};
