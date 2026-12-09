import { AI_DEFAULT_KINDS } from "@/constants/ai-authoring";
import { AXIS_KINDS } from "@/constants/quiz-draft";
import type { AiReplyContext } from "@/types/ai-authoring";
import type { AxisDraft } from "@/types/quiz-draft";
import { isRecord } from "@/utils/object/isRecord";

import { mapAiRef } from "./mapAiRef";
import { mapAiRefs } from "./mapAiRefs";
import { quoteReplyValue } from "./quoteReplyValue";
import { readAiChoice } from "./readAiChoice";
import { readAiItem } from "./readAiItem";
import { readAiKeys } from "./readAiKeys";
import { toNewAiId } from "./toNewAiId";

// An axis of a reply as an axis of the draft. Its ends hold orientations of
// the reply; how many an end takes is for the editor to point out, as for
// any axis.
export const readAiAxis = (
  item: unknown,
  index: number,
  context: AiReplyContext,
): AxisDraft | undefined => {
  const place = { list: "axes" as const, index };
  const axis = readAiItem(item, place, context.problems);

  if (!axis) return undefined;

  const sides = axis.sides ?? {};

  if (!isRecord(sides)) {
    context.problems.push({
      code: "invalid-field",
      place,
      field: "sides",
      value: quoteReplyValue(sides),
    });
  }

  const side = (name: "start" | "end") =>
    mapAiRefs(
      isRecord(sides) ? sides[name] : undefined,
      context.ids.orientations,
      "unknown-orientation",
      { place, field: `sides.${name}` },
      context.problems,
    );

  return {
    id: toNewAiId(axis.id, context.ids.axes, context.createId),
    kind: readAiChoice(
      axis.kind,
      Object.keys(AXIS_KINDS),
      AI_DEFAULT_KINDS.axis,
      { place, field: "kind" },
      context.problems,
    ),
    position: index,
    categoryId: mapAiRef(
      axis.categoryId,
      context.ids.categories,
      "unknown-category",
      { place, field: "categoryId" },
      context.problems,
    ),
    sides: { start: side("start"), end: side("end") },
    ...readAiKeys("axis", axis, place, context),
  };
};
