import { Trans } from "@lingui/react/macro";

// The free place in the crowd: a white circle with a dashed ring, a little
// larger than the people around it.
export const SurveyProbeOfferPlace = () => (
  <span className="relative flex size-21 shrink-0 items-center justify-center rounded-full bg-white font-(family-name:--font-family-poppins) text-2xl font-bold text-gi-primary md:size-25">
    <svg
      className="absolute inset-1.5 size-[calc(100%-12px)] fill-none stroke-gi-light-primary"
      viewBox="0 0 72 72"
    >
      <circle
        cx="36"
        cy="36"
        r="34.5"
        strokeWidth="2"
        strokeDasharray="6.2 5.85"
      />
    </svg>
    <Trans>Ty</Trans>
  </span>
);
