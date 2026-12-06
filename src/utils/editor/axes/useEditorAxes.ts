import { useLingui } from "@lingui/react/macro";
import { useMemo } from "react";

import type { AxisCategoryValue } from "@/components/editor/AxisCategory/AxisCategory.types";
import type { ListedOrientation } from "@/types/orientation";
import type { AxisSide } from "@/types/quiz-draft";
import { toCategoryOptions } from "@/utils/editor/toCategoryOptions";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { changeAxisKind } from "@/utils/quiz-draft/operations/changeAxisKind";
import { removeListItem } from "@/utils/quiz-draft/operations/removeListItem";
import { setAxisCategory } from "@/utils/quiz-draft/operations/setAxisCategory";
import { setAxisSide } from "@/utils/quiz-draft/operations/setAxisSide";
import { setCopyValue } from "@/utils/quiz-draft/operations/setCopyValue";
import { setListOrder } from "@/utils/quiz-draft/operations/setListOrder";

import { getAxisUsers } from "./getAxisUsers";
import { toAxisRowAxis } from "./toAxisRowAxis";

// The axes of the draft as their rows show them, the quiz's categories for
// their menus, and what each control of a row changes in the draft - for the
// axes of the basics tab and of the axis drawer of the results tab alike.
export const useEditorAxes = (
  orientations: ReadonlyMap<string, ListedOrientation>,
) => {
  const { i18n } = useLingui();
  const { draft, apply } = useEditorDraft();
  const lang = draft.languages.default;
  const axes = useMemo(
    () => draft.axes.map((axis) => toAxisRowAxis(axis, orientations, lang)),
    [draft.axes, orientations, lang],
  );

  return {
    axes,
    categories: toCategoryOptions(draft),
    getUsers: (axisId: string) => getAxisUsers(draft, axisId, i18n),
    reorder: (ids: string[]) =>
      apply((each) => setListOrder(each, "axes", ids)),
    rename: (axisId: string, name: string) =>
      apply((each) =>
        setCopyValue(each, { entity: "axis", id: axisId }, "name", lang, name),
      ),
    changeCategory: (axisId: string, value: AxisCategoryValue) =>
      apply((each) =>
        setAxisCategory(each, axisId, value.categoryId, value.groupLead),
      ),
    changeKind: (
      axisId: string,
      kind: string,
      keep?: Partial<Record<AxisSide, string>>,
    ) => apply((each) => changeAxisKind(each, axisId, kind, keep)),
    changeSide: (axisId: string, side: AxisSide, ids: string[]) =>
      apply((each) => setAxisSide(each, axisId, side, ids)),
    remove: (axisId: string) =>
      apply((each) => removeListItem(each, "axes", axisId)),
  };
};
