import {
  API_ORIENTATION_KINDS,
  FALLBACK_ORIENTATION_KIND,
} from "@/constants/quiz-draft";
import type { QuizOrientation } from "@/types/orientation";
import type { OrientationDraft } from "@/types/quiz-draft";
import { toAvatarKeys } from "@/utils/avatar/config/toAvatarKeys";

import { toConfig } from "./toConfig";
import { toCopies } from "./toCopies";

const pick = <Value>(
  byLanguage: Readonly<Record<string, QuizOrientation>>,
  read: (orientation: QuizOrientation) => Value,
): Record<string, Value> =>
  Object.fromEntries(
    Object.entries(byLanguage).map(([lang, each]) => [lang, read(each)]),
  );

// One orientation, read in every language, as an orientation of the draft.
// What old quizzes pack into text - the two forms of a name and an image, a
// slogan, a website, the hidden and official marks - is already unpacked by
// the app's reading and becomes keys, and so do an avatar and an icon of the
// set the API sends.
export const toDraftOrientation = (
  byLanguage: Readonly<Record<string, QuizOrientation>>,
  defaultLang: string,
  position: number,
): OrientationDraft => {
  const orientation = byLanguage[defaultLang];

  return {
    id: orientation.id,
    kind: API_ORIENTATION_KINDS[orientation.type] ?? FALLBACK_ORIENTATION_KIND,
    position,
    linkedOrientationIds: orientation.linkedOrientationIds ?? [],
    config: [
      ...toConfig({
        color: orientation.color,
        website: orientation.websiteUrl,
        // An icon of the set is kept as its id; its image is only its
        // drawing.
        icon: orientation.icon,
        image: orientation.icon ? undefined : orientation.imageUrl,
        "image.m": orientation.imageUrlForms?.masculine,
        "image.f": orientation.imageUrlForms?.feminine,
        hidden: orientation.isHidden || undefined,
        official: orientation.isOfficial || undefined,
      }),
      ...toAvatarKeys(orientation.avatar),
    ],
    copies: [
      ...toCopies(
        "name",
        pick(byLanguage, (each) => each.name),
      ),
      ...toCopies(
        "name.m",
        pick(byLanguage, (each) => each.nameForms?.masculine),
      ),
      ...toCopies(
        "name.f",
        pick(byLanguage, (each) => each.nameForms?.feminine),
      ),
      ...toCopies(
        "description",
        pick(byLanguage, (each) => each.description),
      ),
      ...toCopies(
        "fullDescription",
        pick(byLanguage, (each) => each.fullDescription),
      ),
      ...toCopies(
        "slogan",
        pick(byLanguage, (each) => each.slogan),
      ),
      ...toCopies(
        "explanation",
        pick(byLanguage, (each) => each.explanation),
      ),
    ],
  };
};
