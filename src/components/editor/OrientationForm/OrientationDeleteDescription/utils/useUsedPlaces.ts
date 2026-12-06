import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import type { OrientationUses } from "@/types/editor";

// Where an orientation is used, as parts of one sentence: "w 2 pytaniach
// (4 odpowiedzi)", "na osi „Transport”", "w modułach Kompas i Ranking".
// A kind of place it is not used in is left out.
export const useUsedPlaces = ({
  questions,
  answers,
  axes,
  modules,
}: OrientationUses): string[] => {
  const { t, i18n } = useLingui();
  const list = (names: readonly string[]) =>
    new Intl.ListFormat(i18n.locale, { type: "conjunction" }).format(names);
  const places: string[] = [];

  if (questions > 0) {
    const inQuestions = t({
      message: plural(questions, {
        one: "w # pytaniu",
        other: "w # pytaniach",
      }),
    });
    const ofAnswers = t({
      message: plural(answers, {
        one: "# odpowiedź",
        other: "# odpowiedzi",
      }),
    });

    places.push(`${inQuestions} (${ofAnswers})`);
  }

  if (axes.length > 0) {
    const names = list(axes.map((name) => `„${name}”`));

    places.push(axes.length === 1 ? t`na osi ${names}` : t`na osiach ${names}`);
  }

  if (modules.length > 0) {
    const names = list(modules);

    places.push(
      modules.length === 1 ? t`w module ${names}` : t`w modułach ${names}`,
    );
  }

  return places;
};
