import { useLingui } from "@lingui/react/macro";

import type { SurveyProbeOfferFundingProps } from "./SurveyProbeOfferFunding.types";

// Who pays for the study: the official short set of signs of each programme,
// on the white field it is made for. The funding sentence, which the short
// set has no room for, is its text for a screen reader.
export const SurveyProbeOfferFunding = ({
  funding,
}: SurveyProbeOfferFundingProps) => {
  const { i18n } = useLingui();

  return (
    <div className="flex w-full flex-col items-center gap-3 rounded-2xl bg-white p-4">
      {funding.map(({ source, programme, shortSet }) => (
        <img
          key={shortSet}
          src={shortSet}
          alt={`${i18n._(source)} ${i18n._(programme)}`}
          className="h-auto w-full max-w-70"
        />
      ))}
    </div>
  );
};
