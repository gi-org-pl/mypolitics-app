import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import type { StartAiPreviewSkippedProps } from "./StartAiPreviewSkipped.types";

// How many settings of the reply the editor left out - images, links,
// avatars, what only the team sets - and where they are added instead.
export const StartAiPreviewSkipped = ({
  count,
}: StartAiPreviewSkippedProps) => {
  const { t } = useLingui();

  if (count === 0) return null;

  return (
    <p className="text-sm leading-5 text-gi-primary/70">
      {t({
        message: plural(count, {
          one: "Pominięto # ustawienie, którego AI nie dodaje. Obrazy, linki i awatary dodasz w edytorze.",
          few: "Pominięto # ustawienia, których AI nie dodaje. Obrazy, linki i awatary dodasz w edytorze.",
          many: "Pominięto # ustawień, których AI nie dodaje. Obrazy, linki i awatary dodasz w edytorze.",
          other:
            "Pominięto # ustawienia, których AI nie dodaje. Obrazy, linki i awatary dodasz w edytorze.",
        }),
      })}
    </p>
  );
};
