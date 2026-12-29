import { useLingui } from "@lingui/react/macro";

import { CategoryStop } from "./CategoryStop/CategoryStop";
import type { CategoryStopsProps } from "./CategoryStops.types";
import { getCategoryNames } from "./utils/getCategoryNames";

// One row per category that moved the position, to take it out of the way or
// put it back, then the categories that hardly moved it, and the ones with
// no compass question, each group in one line.
export const CategoryStops = ({
  arrows,
  leftOutIds,
  onToggle,
}: CategoryStopsProps) => {
  const { t } = useLingui();
  const minor = getCategoryNames(arrows, "minor");
  const none = getCategoryNames(arrows, "none");

  return (
    <div className="flex flex-col gap-2 text-sm leading-5">
      {arrows
        .filter(({ kind }) => kind === "arrow")
        .map((arrow) => (
          <CategoryStop
            key={arrow.categoryId}
            arrow={arrow}
            isOn={!leftOutIds.includes(arrow.categoryId)}
            onToggle={() => onToggle(arrow.categoryId)}
          />
        ))}
      {minor && (
        <p className="text-gi-dark-gray">{t`${minor}: prawie bez wpływu.`}</p>
      )}
      {none && (
        <p className="text-gi-dark-gray">{t`${none}: nie wpływa na kompas.`}</p>
      )}
    </div>
  );
};
