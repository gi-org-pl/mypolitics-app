import { MOCK_DEFAULT_COLOR } from "@/constants/quiz-mocks";
import type {
  LegacyEffects,
  LegacyQuiz,
  LegacyText,
} from "@/services/api/schemas/legacyQuiz";
import type { BundleOrientation } from "@/services/api/schemas/quizBundle";
import { toMockId } from "@/services/api/utils/mock/toMockId";
import { uniqueBy } from "@/utils/array/uniqueBy";
import { toOwnImageUrl } from "@/utils/url/toOwnImageUrl";

import { toBundleText } from "./toBundleText";

interface LegacyRecord {
  id: string;
  type: BundleOrientation["type"];
  name?: LegacyText;
  description?: LegacyText;
  explanation?: LegacyText;
  color?: string | null;
  logoUrl?: string | null;
  linkedOrientations?: string[] | null;
}

// Every orientation of a quiz of the old site as the API takes it in a
// survey, each once, the first kept: its orientations, its traits - the API
// has no type for them, so they are ideologies that a traits module names -
// and the parties of its effects. The API needs a name, a description and a
// colour: an orientation with no Polish name is left out, one with no
// description is described by its name, and one with no colour gets
// `MOCK_DEFAULT_COLOR`. An image of one of the quiz image stores is written
// on the app's own image host (`toOwnImageUrl`). Links to an orientation the
// quiz does not have are dropped.
export const toBundleOrientations = (
  quiz: Pick<LegacyQuiz, "orientations" | "traits">,
  effects: Pick<LegacyEffects, "parties">,
): BundleOrientation[] => {
  const records: LegacyRecord[] = [
    ...quiz.orientations.map((orientation) => ({
      ...orientation,
      name: orientation.generalName,
    })),
    ...(quiz.traits ?? []).map((trait) => ({
      ...trait,
      type: "IDEOLOGY" as const,
    })),
    ...(effects.parties ?? []).map((party) => ({
      ...party,
      type: "PARTY" as const,
    })),
  ];
  const orientations = uniqueBy(
    records.flatMap((record): BundleOrientation[] => {
      const generalName = toBundleText(record.name);

      return generalName
        ? [
            {
              id: toMockId(record.id),
              type: record.type,
              generalName,
              description: toBundleText(record.description) ?? generalName,
              color: record.color?.trim() || MOCK_DEFAULT_COLOR,
              logoUrl: toOwnImageUrl(record.logoUrl || undefined) ?? null,
              explanation: toBundleText(record.explanation),
              linkedOrientations: (record.linkedOrientations ?? []).map((id) =>
                toMockId(id),
              ),
            },
          ]
        : [];
    }),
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
