import type { OrientationFormValues } from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import { isSameOrientationLook } from "@/utils/quiz-draft/isSameOrientationLook";
import { toOrientationFormValues } from "@/utils/quiz-draft/toOrientationFormValues";

import { removeConfigValue } from "./removeConfigValue";
import { setConfigValue } from "./setConfigValue";
import { setCopyValue } from "./setCopyValue";
import { setOrientationLook } from "./setOrientationLook";
import { updateEntityKeys } from "./updateEntityKeys";

const TEXT_KEYS = ["name", "description", "fullDescription"] as const;

const GENDERED_NAME_KEYS = new Set(["name.m", "name.f"]);

// Writes what the orientation form changed, in one language, and nothing
// else: keys the form does not show stay as they are. A new name replaces
// the masculine and feminine forms of that language too (an import brings
// them), so the taker sees the new name. An empty website removes it. A
// changed look is written (`setOrientationLook`); one left as it opened
// writes nothing, so an image or an emoji the orientation is drawn with
// stays - except an icon the orientation does not store yet (an emblem it
// opened as an icon, or an icon following the name), which is written, so
// the app draws what the form showed.
export const updateOrientation = (
  draft: QuizDraft,
  id: string,
  values: OrientationFormValues,
  lang: string,
): QuizDraft => {
  const orientation = draft.orientations.find((item) => item.id === id);

  if (!orientation) {
    return draft;
  }

  const before = toOrientationFormValues(orientation, lang);
  const ref = { entity: "orientation", id } as const;
  let next: QuizDraft =
    values.kind === before.kind
      ? draft
      : {
          ...draft,
          orientations: draft.orientations.map((item) =>
            item.id === id ? { ...item, kind: values.kind } : item,
          ),
        };

  for (const key of TEXT_KEYS) {
    if (values[key] !== before[key]) {
      next = setCopyValue(next, ref, key, lang, values[key]);
    }
  }

  if (values.name !== before.name) {
    next = updateEntityKeys(next, ref, (lists) => ({
      ...lists,
      copies: lists.copies.filter(
        (copy) => !(copy.lang === lang && GENDERED_NAME_KEYS.has(copy.key)),
      ),
    }));
  }

  if (values.color !== before.color) {
    next = setConfigValue(next, ref, "color", values.color);
  }

  if (values.website !== before.website) {
    next =
      values.website.trim() === ""
        ? removeConfigValue(next, ref, "website")
        : setConfigValue(next, ref, "website", values.website.trim());
  }

  if (!isSameOrientationLook(values, before, orientation.config)) {
    next = setOrientationLook(next, id, values);
  }

  return next;
};
