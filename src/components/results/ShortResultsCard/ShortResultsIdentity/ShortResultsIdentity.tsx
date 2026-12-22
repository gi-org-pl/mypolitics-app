import { useLingui } from "@lingui/react/macro";

import { NoMatchMark } from "@/components/shared/NoMatchMark/NoMatchMark";
import { ResultRing } from "@/components/shared/ResultRing/ResultRing";
import type { HeaderResult } from "@/types/results";

import type { ShortResultsIdentitySize } from "../ShortResultsCard.types";
import { IDENTITY_SIZES } from "./ShortResultsIdentity.constants";

interface ShortResultsIdentityProps {
  result: HeaderResult | null; // null = nothing matches
  size: ShortResultsIdentitySize;
}

// Who the taker is, as the header of the full result says it: the ring with
// the confidence, and the name. The confidence is white like the name: the
// colour of its band is in the ring, and is too dark for text on this
// surface. Where the card has room it is what the picture is about: centred,
// the ring over the name.
export const ShortResultsIdentity = ({
  result,
  size,
}: ShortResultsIdentityProps) => {
  const { t } = useLingui();
  const isRow = size === "row";
  const { ringZoom, name, confidence: confidenceSize } = IDENTITY_SIZES[size];
  const confidence = Math.round(result?.confidence ?? 0);

  return (
    <div
      data-testid="short-results-identity"
      data-size={size}
      className={`flex items-center p-1 text-white ${isRow ? "gap-4" : "flex-col gap-3 text-center"}`}
    >
      <div style={{ zoom: ringZoom }}>
        {result ? <ResultRing {...result} /> : <NoMatchMark />}
      </div>
      <div className={isRow ? "min-w-0 flex-1" : "max-w-full"}>
        <p className={`font-bold wrap-break-word ${name}`}>
          {result ? result.name : t`Brak dopasowania`}
        </p>
        {result && (
          <p className={`font-bold ${confidenceSize}`}>
            {t`${confidence}% pewności`}
          </p>
        )}
      </div>
    </div>
  );
};
