import { useLingui } from "@lingui/react/macro";
import { useMemo } from "react";

import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { toOrientationGroups } from "@/utils/editor/toOrientationGroups";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";

import { useBasicsDrop } from "./useBasicsDrop";
import { useCreateAxis } from "./useCreateAxis";

// What the whole tab shares: the quiz's orientations in groups (for the pool
// and every picker), whether it is a phone (the pool is not dragged from
// there), whether the quiz is waiting for review (nothing is edited then),
// and what drags and the outline axis do.
export const useBasicsTab = () => {
  const { i18n } = useLingui();
  const { draft } = useEditorDraft();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const createAxis = useCreateAxis();
  const onDrop = useBasicsDrop(createAxis);
  const groups = useMemo(() => toOrientationGroups(draft, i18n), [draft, i18n]);
  const orientations = useMemo(
    () =>
      new Map(
        groups.flatMap(({ orientations: listed }) =>
          listed.map((orientation) => [orientation.id, orientation] as const),
        ),
      ),
    [groups],
  );

  return {
    groups,
    orientations,
    isPhone,
    isReadOnly: draft.status !== "draft",
    createAxis,
    onDrop,
  };
};
