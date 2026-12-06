import { useLingui } from "@lingui/react/macro";
import { useId, useState } from "react";

import type { PartnersListProps } from "./PartnersList.types";
import { PartnersListToggle } from "./PartnersListToggle/PartnersListToggle";
import { PartnersSection } from "./PartnersSection/PartnersSection";
import { getPartnersSummary } from "./utils/getPartnersSummary";

// "Partnerzy i media" on the home page: a calm wall of logos in groups (those
// who worked with us, those who wrote or spoke about us), each group showing
// its first rows, and one "Pokaż wszystkie" for the whole wall. Nothing when
// there is no group.
export const PartnersList = ({ sections }: PartnersListProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const listIdPrefix = useId();
  const [isExpanded, setIsExpanded] = useState(false);

  if (sections.length === 0) return null;

  const { total, hasHidden } = getPartnersSummary(sections);
  const listIds = sections.map((_, index) => `${listIdPrefix}-${index}`);

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
      >
        {t`Partnerzy i media`}
      </h2>
      <div className="flex flex-col gap-6">
        {sections.map((section, index) => (
          <PartnersSection
            key={listIds[index]}
            section={section}
            listId={listIds[index]}
            isExpanded={isExpanded}
          />
        ))}
        {hasHidden && (
          <PartnersListToggle
            total={total}
            isExpanded={isExpanded}
            controlsIds={listIds.join(" ")}
            onToggle={() => setIsExpanded((value) => !value)}
          />
        )}
      </div>
    </section>
  );
};
