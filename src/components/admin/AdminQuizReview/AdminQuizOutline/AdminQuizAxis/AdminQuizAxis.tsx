import { Trans, useLingui } from "@lingui/react/macro";

import type { AdminQuizAxisProps } from "./AdminQuizAxis.types";
import { toOrientationNames } from "./utils/toOrientationNames";

// One axis of the outline: its name, and the orientations at its two ends
// with the track between them. Each end wraps on its own; a nameless end
// is a dash.
export const AdminQuizAxis = ({ axis, orientations }: AdminQuizAxisProps) => {
  const { t } = useLingui();
  const negative = toOrientationNames(
    axis.negativeOrientationIds,
    orientations,
  );
  const positive = toOrientationNames(
    axis.positiveOrientationIds,
    orientations,
  );

  return (
    <li className="flex flex-col gap-2 rounded-2xl border border-gi-dark-ash px-4 py-3">
      <p className="text-base leading-5 font-bold wrap-break-word">
        {axis.name ?? t`Oś bez nazwy`}
      </p>
      <p className="flex items-center gap-3 text-sm leading-5">
        <span className="min-w-0 flex-1 wrap-break-word sm:flex-none">
          <span className="sr-only">
            <Trans>Jeden koniec:</Trans>{" "}
          </span>
          {negative || "-"}
        </span>
        <span aria-hidden className="h-0.5 w-8 shrink-0 bg-gi-dark-ash" />
        <span className="min-w-0 flex-1 text-right wrap-break-word sm:flex-none sm:text-left">
          <span className="sr-only">
            <Trans>Drugi koniec:</Trans>{" "}
          </span>
          {positive || "-"}
        </span>
      </p>
    </li>
  );
};
