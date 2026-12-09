import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import type { StartSource } from "../../../../EditorStart.types";

// The line under a source's title: where it comes from - the sample, or a
// quiz of myPolitics - and how many questions, orientations and axes it has,
// as far as they are known before it is read.
export const useSourceDetail = ({ kind, counts }: StartSource): string => {
  const { t } = useLingui();
  const parts: string[] = [];

  if (kind === "sample") parts.push(t`wzór od myPolitics`);
  if (kind === "quiz") parts.push(t`quiz myPolitics`);

  if (counts) {
    parts.push(
      t({
        message: plural(counts.questions, {
          one: "# pytanie",
          few: "# pytania",
          many: "# pytań",
          other: "# pytania",
        }),
      }),
      t({
        message: plural(counts.orientations, {
          one: "# orientacja",
          few: "# orientacje",
          many: "# orientacji",
          other: "# orientacji",
        }),
      }),
    );

    if (counts.axes !== undefined) {
      parts.push(
        t({
          message: plural(counts.axes, {
            one: "# oś",
            few: "# osie",
            many: "# osi",
            other: "# osi",
          }),
        }),
      );
    }
  }

  return parts.join(" · ");
};
