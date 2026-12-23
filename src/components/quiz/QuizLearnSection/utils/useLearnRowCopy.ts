import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import type { QuizLearnRowKind } from "../QuizLearnSection.types";

// The sentence of a row and its line of explanation. The identity's line
// counts the results of the quiz's archetype; when those are not identities
// (states, styles, parties) the row speaks of a result instead.
export const useLearnRowCopy = (
  kind: QuizLearnRowKind,
  archetypeCount: number,
  areIdentities = true,
): { title: string; text: string } => {
  const { t } = useLingui();

  switch (kind) {
    case "map":
      return {
        title: t`Zobaczysz, gdzie stoisz na mapie poglądów.`,
        text: t`Dwie osie - gospodarka i światopogląd - i Twoje miejsce między nimi.`,
      };
    case "identity":
      return areIdentities
        ? {
            title: t`Poznasz tożsamość, która najlepiej Cię opisuje.`,
            text: t`Jedna z ${archetypeCount} tożsamości, z opisem i dopasowaniem w procentach.`,
          }
        : {
            title: t`Poznasz wynik, który najlepiej Cię opisuje.`,
            text: t`Jeden z ${plural(archetypeCount, { one: "# wyniku", few: "# wyników", many: "# wyników", other: "# wyniku" })}, z opisem i dopasowaniem w procentach.`,
          };
    case "ranking":
      return {
        title: t`Zobaczysz, co jest Ci najbliższe, i jak daleko do reszty.`,
        text: t`Pełny ranking, od najbliższego do najdalszego, w procentach.`,
      };
    default:
      return {
        title: t`Porównasz się ze znajomymi.`,
        text: t`Wymieńcie się identyfikatorami wyników i zobaczcie, gdzie się różnicie.`,
      };
  }
};
