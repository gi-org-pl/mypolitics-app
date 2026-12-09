import type { AiReplyContext, AiReplyPlace } from "@/types/ai-authoring";
import type { AnswerEffect } from "@/types/quiz-draft";
import { isRecord } from "@/utils/object/isRecord";

import { mapAiRef } from "./mapAiRef";
import { quoteReplyValue } from "./quoteReplyValue";

// The orientations an answer feeds, as a reply writes them: objects with an
// orientation id and a weight, or the bare ids. Without a weight an effect
// takes the answer's; an effect without an orientation, or with a weight
// that is not a positive number, is a problem. An orientation fed twice is
// fed once, with the first weight.
export const readAiEffects = (
  value: unknown,
  answerWeight: number,
  place: AiReplyPlace,
  context: AiReplyContext,
): AnswerEffect[] => {
  if (value === undefined || value === null) return [];

  if (!Array.isArray(value)) {
    context.problems.push({
      code: "invalid-field",
      place,
      field: "effects",
      value: quoteReplyValue(value),
    });

    return [];
  }

  const effects: AnswerEffect[] = [];

  for (const each of value) {
    const effect: Record<string, unknown> = isRecord(each)
      ? each
      : { orientationId: each };

    if (effect.orientationId === undefined || effect.orientationId === null) {
      context.problems.push({
        code: "invalid-field",
        place,
        field: "effects.orientationId",
        value: quoteReplyValue(each),
      });
      continue;
    }

    const orientationId = mapAiRef(
      effect.orientationId,
      context.ids.orientations,
      "unknown-orientation",
      { place, field: "effects" },
      context.problems,
    );
    const weight = effect.weight ?? answerWeight;

    if (
      !(typeof weight === "number" && Number.isFinite(weight) && weight > 0)
    ) {
      context.problems.push({
        code: "invalid-field",
        place,
        field: "effects.weight",
        value: quoteReplyValue(weight),
      });
    } else if (
      orientationId !== null &&
      !effects.some((added) => added.orientationId === orientationId)
    ) {
      effects.push({ orientationId, weight });
    }
  }

  return effects;
};
