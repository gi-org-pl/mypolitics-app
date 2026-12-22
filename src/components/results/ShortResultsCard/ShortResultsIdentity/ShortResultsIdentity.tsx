import { useLingui } from "@lingui/react/macro";

import { NoMatchMark } from "@/components/shared/NoMatchMark/NoMatchMark";
import { ResultRing } from "@/components/shared/ResultRing/ResultRing";
import type { HeaderResult } from "@/types/results";

interface ShortResultsIdentityProps {
  result: HeaderResult | null; // null = nothing matches
}

// Who the taker is, as the header of the full result says it: the ring with
// the confidence, and the name. The confidence is white like the name: the
// colour of its band is in the ring, and is too dark for text on this
// surface.
export const ShortResultsIdentity = ({ result }: ShortResultsIdentityProps) => {
  const { t } = useLingui();
  const confidence = Math.round(result?.confidence ?? 0);

  return (
    <div
      data-testid="short-results-identity"
      className="flex items-center gap-4 p-1 text-white"
    >
      {result ? <ResultRing {...result} /> : <NoMatchMark />}
      <div className="min-w-0 flex-1">
        <p className="text-2xl leading-7.5 font-bold wrap-break-word">
          {result ? result.name : t`Brak dopasowania`}
        </p>
        {result && (
          <p className="text-base leading-6 font-bold">
            {t`${confidence}% pewności`}
          </p>
        )}
      </div>
    </div>
  );
};
