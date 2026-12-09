import { AI_DEFAULT_KINDS } from "@/constants/ai-authoring";
import { ORIENTATION_KINDS } from "@/constants/quiz-draft";
import type { AiReplyContext } from "@/types/ai-authoring";
import type { OrientationDraft } from "@/types/quiz-draft";
import { mapAiRefs } from "./mapAiRefs";
import { readAiChoice } from "./readAiChoice";
import { readAiItem } from "./readAiItem";
import { readAiKeys } from "./readAiKeys";
import { toNewAiId } from "./toNewAiId";

// An orientation of a reply as an orientation of the draft.
export const readAiOrientation = (
  item: unknown,
  index: number,
  context: AiReplyContext,
): OrientationDraft | undefined => {
  const place = { list: "orientations" as const, index };
  const orientation = readAiItem(item, place, context.problems);

  if (!orientation) return undefined;

  return {
    id: toNewAiId(orientation.id, context.ids.orientations, context.createId),
    kind: readAiChoice(
      orientation.kind,
      Object.keys(ORIENTATION_KINDS),
      AI_DEFAULT_KINDS.orientation,
      { place, field: "kind" },
      context.problems,
    ),
    position: index,
    linkedOrientationIds: mapAiRefs(
      orientation.linkedOrientationIds,
      context.ids.orientations,
      "unknown-orientation",
      { place, field: "linkedOrientationIds" },
      context.problems,
    ),
    ...readAiKeys("orientation", orientation, place, context),
  };
};
