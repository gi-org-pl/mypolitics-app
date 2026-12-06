import type { AxisRowAxis } from "@/components/editor/AxisRow/AxisRow.types";
import type { ListedOrientation } from "@/types/orientation";
import type { AxisDraft } from "@/types/quiz-draft";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

// An axis of the draft the way its row shows it: its title, kind, category
// and the orientations at its ends, in the language the editor edits. An
// id at an end that the draft has no orientation for is not shown.
export const toAxisRowAxis = (
  axis: AxisDraft,
  orientations: ReadonlyMap<string, ListedOrientation>,
  lang: string,
): AxisRowAxis => {
  const toEnd = (ids: readonly string[]) =>
    ids.flatMap((id) => {
      const orientation = orientations.get(id);

      return orientation ? [orientation] : [];
    });

  return {
    id: axis.id,
    name: readCopy(axis.copies, "name", lang, lang) ?? "",
    kind: axis.kind,
    category: {
      categoryId: axis.categoryId,
      groupLead: readConfig("axis", axis.config, "groupLead") === true,
    },
    sides: { start: toEnd(axis.sides.start), end: toEnd(axis.sides.end) },
  };
};
