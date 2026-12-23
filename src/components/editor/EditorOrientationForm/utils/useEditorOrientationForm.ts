import { useLingui } from "@lingui/react/macro";
import { useEffect, useState } from "react";

import { ORIENTATION_KINDS } from "@/constants/quiz-draft";
import type { OrientationFormValues } from "@/types/editor";
import { getUsedPartyLogos } from "@/utils/asset-library/getUsedPartyLogos";
import { getOrientationUses } from "@/utils/editor/getOrientationUses";
import { getUsedAvatarSymbols } from "@/utils/editor/getUsedAvatarSymbols";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { getUsedOrientationIcons } from "@/utils/orientation-icon/getUsedOrientationIcons";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { getNewOrientationColor } from "@/utils/quiz-draft/getNewOrientationColor";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";
import { addOrientation } from "@/utils/quiz-draft/operations/addOrientation";
import { removeListItem } from "@/utils/quiz-draft/operations/removeListItem";
import { updateOrientation } from "@/utils/quiz-draft/operations/updateOrientation";
import { toOrientationFormLook } from "@/utils/quiz-draft/toOrientationFormLook";
import { toOrientationFormValues } from "@/utils/quiz-draft/toOrientationFormValues";

const GENDERED_NAME_KEYS = ["name.m", "name.f"];

// The orientation form on the open draft, in the language the editor edits:
// a new orientation starts as the table's first kind with the first colour
// no orientation has and an icon, the best match for its name;
// one being edited starts from its values. Sending adds
// or updates it, deleting removes it from everywhere; each closes the form.
// New or edited is decided once, when the form opens: an id the draft does
// not have opens as new, and an orientation deleted (in another tab) while
// its form is open closes the form instead of turning it into a new one.
export const useEditorOrientationForm = (
  orientationId: string | undefined,
  onClose: () => void,
  onDelete?: (id: string) => void,
) => {
  const { i18n } = useLingui();
  const { draft, apply } = useEditorDraft();
  const lang = draft.languages.default;
  const orientation = draft.orientations.find(({ id }) => id === orientationId);
  const [editedId] = useState(() => orientation?.id);
  const isGone = editedId !== undefined && !orientation;
  // The values the form opens with are read once: edits elsewhere while it
  // is open do not reset what the author typed.
  const [initialValues] = useState<OrientationFormValues>(() =>
    orientation
      ? toOrientationFormValues(orientation, lang)
      : {
          name: "",
          kind: Object.keys(ORIENTATION_KINDS)[0],
          color: getNewOrientationColor(draft.orientations),
          description: "",
          fullDescription: "",
          website: "",
          ...toOrientationFormLook([]),
        },
  );

  useEffect(() => {
    if (isGone) {
      onClose();
    }
  }, [isGone, onClose]);

  return {
    isNew: editedId === undefined,
    initialValues,
    hasGenderedForms:
      orientation?.copies.some(
        (copy) => copy.lang === lang && GENDERED_NAME_KEYS.includes(copy.key),
      ) ?? false,
    takenNames: draft.orientations
      .filter(({ id }) => id !== orientation?.id)
      .map(({ copies }) => readCopy(copies, "name", lang, lang) ?? ""),
    usedSymbols: getUsedAvatarSymbols(draft.orientations, editedId, lang),
    usedIcons: getUsedOrientationIcons(draft.orientations, editedId, lang),
    usedParties: getUsedPartyLogos(draft.orientations, editedId),
    uses: orientation
      ? getOrientationUses(draft, orientation.id, i18n)
      : undefined,
    onSubmit: (values: OrientationFormValues) => {
      apply((current) =>
        editedId === undefined
          ? addOrientation(current, createDraftId(), values, lang)
          : updateOrientation(current, editedId, values, lang),
      );
      onClose();
    },
    onDelete: orientation
      ? () => {
          onDelete?.(orientation.id);
          apply((current) =>
            removeListItem(current, "orientations", orientation.id),
          );
          onClose();
        }
      : undefined,
  };
};
