import type { I18n } from "@lingui/core";

import { ORIENTATION_KINDS } from "@/constants/quiz-draft";
import type { OrientationGroup } from "@/types/orientation";
import type { QuizDraft } from "@/types/quiz-draft";
import { getOrientationKindIcon } from "@/utils/quiz-draft/getOrientationKindIcon";
import { groupOrientationsByKind } from "@/utils/quiz-draft/groupOrientationsByKind";

import { toListedOrientation } from "./toListedOrientation";

// The orientations of the draft as the pool and the pickers group them: one
// group per kind that has any, named by the kind's plural, with its icon.
export const toOrientationGroups = (
  draft: QuizDraft,
  i18n: I18n,
): OrientationGroup[] =>
  groupOrientationsByKind(draft.orientations).map(({ kind, orientations }) => ({
    id: kind,
    label: i18n._(ORIENTATION_KINDS[kind].plural),
    iconUrl: getOrientationKindIcon(kind),
    orientations: orientations.map((orientation) =>
      toListedOrientation(orientation, draft.languages.default),
    ),
  }));
