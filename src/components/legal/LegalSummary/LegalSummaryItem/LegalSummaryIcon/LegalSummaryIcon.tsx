import { LEGAL_SUMMARY_ICON_PATHS } from "./LegalSummaryIcon.constants";
import type { LegalSummaryIconProps } from "./LegalSummaryIcon.types";

// The icon of a point of the summary, in a round white badge. It only
// decorates the heading next to it, so assistive technology skips it.
export const LegalSummaryIcon = ({ name }: LegalSummaryIconProps) => (
  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-mp-blue">
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
      data-icon={name}
    >
      {LEGAL_SUMMARY_ICON_PATHS[name].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  </span>
);
