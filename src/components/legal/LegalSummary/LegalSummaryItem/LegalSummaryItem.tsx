import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { LegalSummaryIcon } from "./LegalSummaryIcon/LegalSummaryIcon";
import type { LegalSummaryItemProps } from "./LegalSummaryItem.types";

// One point of the summary: its icon and heading, a sentence or two, and a
// link to the section of the document it sums up, named by that section. A
// router link, as in the table of contents: a plain fragment link loses the
// position in Firefox and Safari.
export const LegalSummaryItem = ({
  icon,
  heading,
  text,
  section,
  sectionTitle,
}: LegalSummaryItemProps) => (
  <li className="flex w-full flex-col gap-2 rounded-lg bg-gi-light-gray p-4">
    <div className="flex items-center gap-3">
      <LegalSummaryIcon name={icon} />
      <h3 className="text-base leading-tight font-bold">{heading}</h3>
    </div>
    <p className="text-sm leading-normal">{text}</p>
    <Link
      to={`#${section}`}
      className={`mt-auto flex items-start gap-1 self-start rounded-sm text-sm leading-normal font-bold underline ${FOCUS_CLASS_NAME}`}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mt-0.5 size-4 shrink-0"
      >
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
      {sectionTitle}
    </Link>
  </li>
);
