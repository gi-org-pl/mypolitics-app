import type {
  LegacyEffects,
  LegacyQuiz,
} from "@/services/api/schemas/legacyQuiz";
import type { MockOrientationReply } from "@/types/quiz-mock";
import { uniqueBy } from "@/utils/array/uniqueBy";

import { toMockId } from "./toMockId";
import { toPolishText } from "./toPolishText";

// Every orientation of a quiz of the old site, each once, the first kept: its
// orientations, its traits - the API has no type for them, so they are
// ideologies that a traits module names - and the parties of its effects.
// Links to an orientation the quiz does not have are dropped.
export const toMockOrientations = (
  quiz: Pick<LegacyQuiz, "orientations" | "traits">,
  effects: Pick<LegacyEffects, "parties">,
  surveyId: string,
): MockOrientationReply[] => {
  const orientations = uniqueBy<MockOrientationReply>(
    [
      ...quiz.orientations.map((orientation) => ({
        id: toMockId(orientation.id),
        type: orientation.type,
        generalName: toPolishText(orientation.generalName),
        description: toPolishText(orientation.description),
        color: orientation.color ?? null,
        logoUrl: orientation.logoUrl || null,
        avatar: null,
        explanation: toPolishText(orientation.explanation),
        linkedOrientations: (orientation.linkedOrientations ?? []).map((id) =>
          toMockId(id),
        ),
        surveyId,
      })),
      ...(quiz.traits ?? []).map((trait) => ({
        id: toMockId(trait.id),
        type: "IDEOLOGY" as const,
        generalName: toPolishText(trait.name),
        description: toPolishText(trait.description),
        color: trait.color ?? null,
        logoUrl: trait.logoUrl || null,
        avatar: null,
        explanation: null,
        linkedOrientations: [],
        surveyId,
      })),
      ...(effects.parties ?? []).map((party) => ({
        id: toMockId(party.id),
        type: "PARTY" as const,
        generalName: toPolishText(party.name),
        description: null,
        color: party.color ?? null,
        logoUrl: party.logoUrl || null,
        avatar: null,
        explanation: null,
        linkedOrientations: [],
        surveyId,
      })),
    ],
    ({ id }) => id,
  );
  const ids = new Set(orientations.map(({ id }) => id));

  return orientations.map((orientation) => ({
    ...orientation,
    linkedOrientations: [...new Set(orientation.linkedOrientations)].filter(
      (id) => id !== orientation.id && ids.has(id),
    ),
  }));
};
