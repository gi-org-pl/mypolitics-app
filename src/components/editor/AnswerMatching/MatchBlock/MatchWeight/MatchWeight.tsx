import { Trans, useLingui } from "@lingui/react/macro";

import type { MatchWeightProps } from "./MatchWeight.types";

// The weight of an answer beside its matching, as a 28 px pill: "Waga ×n".
// It only shows the weight; the answers sub-tab changes it.
export const MatchWeight = ({ weight }: MatchWeightProps) => {
  const { i18n } = useLingui();

  return (
    <p className="flex h-7 shrink-0 items-center gap-1 rounded-full border border-gi-dark-ash bg-white px-2.5 text-gi-primary">
      <span className="text-xs leading-3.5 text-gi-primary/60">
        <Trans>Waga</Trans>
      </span>{" "}
      <span className="text-sm leading-4.5 font-bold">
        ×{i18n.number(weight, { maximumFractionDigits: 2 })}
      </span>
    </p>
  );
};
