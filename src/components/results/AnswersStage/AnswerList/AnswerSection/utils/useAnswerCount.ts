import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import type { AnswerItem } from "@/types/module-scene";

// How many answers there are, in words - or questions, once one of them was
// skipped and has no answer to count.
export const useAnswerCount = (items: readonly AnswerItem[]): string => {
  const { t } = useLingui();

  return items.every(({ answer }) => answer !== undefined)
    ? t`${plural(items.length, {
        one: "# odpowiedź",
        few: "# odpowiedzi",
        many: "# odpowiedzi",
        other: "# odpowiedzi",
      })}`
    : t`${plural(items.length, {
        one: "# pytanie",
        few: "# pytania",
        many: "# pytań",
        other: "# pytania",
      })}`;
};
