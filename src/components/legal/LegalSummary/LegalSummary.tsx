import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LEGAL_DOCUMENT_TEXT_ID } from "@/constants/legal";

import type { LegalSummaryProps } from "./LegalSummary.types";
import { LegalSummaryItem } from "./LegalSummaryItem/LegalSummaryItem";
import { getSectionTitle } from "./utils/getSectionTitle";

// The points of a legal document in plain language, above the table of
// contents: one card per point, one column on a phone, two from `md` and
// three from `lg`. A router link skips them to the full text, and the line below
// says that only the full text is binding. Plain HTML: it works before the
// scripts load. A document without a summary shows nothing.
export const LegalSummary = ({ items, headings }: LegalSummaryProps) => {
  const { t } = useLingui();
  const headingId = useId();

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 print:hidden"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-xl leading-tight font-bold md:text-2xl"
        >
          <Trans>Najważniejsze w skrócie</Trans>
        </h2>
        <Link
          to={`#${LEGAL_DOCUMENT_TEXT_ID}`}
          className={`rounded-sm text-sm leading-normal underline ${FOCUS_CLASS_NAME}`}
        >
          <Trans>Przejdź do pełnego dokumentu</Trans>
        </Link>
      </div>

      <ul
        aria-label={t`Najważniejsze punkty`}
        className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((item) => (
          <LegalSummaryItem
            key={`${item.section}-${item.heading}`}
            {...item}
            sectionTitle={getSectionTitle(item, headings)}
          />
        ))}
      </ul>

      <p className="text-sm leading-normal">
        <Trans>
          To skrót najważniejszych informacji. Wiążąca jest pełna treść
          dokumentu poniżej.
        </Trans>
      </p>
    </section>
  );
};
