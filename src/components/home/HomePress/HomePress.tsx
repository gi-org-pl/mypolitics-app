import { useLingui } from "@lingui/react/macro";
import { useId, useState } from "react";

import { PHONE_HIGHLIGHTED_COUNT } from "./HomePress.constants";
import type { HomePressProps } from "./HomePress.types";
import { HomePressCard } from "./HomePressCard/HomePressCard";
import { HomePressToggle } from "./HomePressToggle/HomePressToggle";
import { splitPressEntries } from "./utils/splitPressEntries";

// "Piszą o nas" on the home page: the highlighted publications about
// myPolitics as cards - three columns on a laptop, two on a tablet, one on a
// phone, where only the first three show - and "Wszystkie publikacje", which
// adds the others to the same list. Nothing when there is no publication.
export const HomePress = ({ entries }: HomePressProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const listId = useId();
  const [isExpanded, setIsExpanded] = useState(false);

  if (entries.length === 0) return null;

  const { highlighted, others } = splitPressEntries(entries);
  const hasMore = others.length > 0;
  const shown = isExpanded ? [...highlighted, ...others] : highlighted;

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
      >
        {t`Piszą o nas`}
      </h2>
      <div className="flex flex-col gap-2 md:gap-3">
        <ul
          id={listId}
          className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3"
        >
          {shown.map((entry, index) => (
            <li
              key={entry.url}
              className={`min-w-0 ${
                hasMore && !isExpanded && index >= PHONE_HIGHLIGHTED_COUNT
                  ? "max-md:hidden"
                  : ""
              }`}
            >
              <HomePressCard entry={entry} />
            </li>
          ))}
        </ul>
        {hasMore && (
          <HomePressToggle
            isExpanded={isExpanded}
            controlsId={listId}
            onToggle={() => setIsExpanded((value) => !value)}
          />
        )}
      </div>
    </section>
  );
};
