import { useLingui } from "@lingui/react/macro";

import { CategoryStop } from "./CategoryStop/CategoryStop";
import type { CategoryStopsProps } from "./CategoryStops.types";
import { getCategoryNames } from "./utils/getCategoryNames";

// One line per category that moved the position, then the categories that
// hardly moved it, and the ones with no compass question, each group in one
// line.
export const CategoryStops = ({ arrows }: CategoryStopsProps) => {
  const { t } = useLingui();
  const minor = getCategoryNames(arrows, "minor");
  const none = getCategoryNames(arrows, "none");

  return (
    <div className="flex flex-col gap-2.5 text-sm leading-5">
      {arrows
        .filter(({ kind }) => kind === "arrow")
        .map((arrow) => (
          <CategoryStop key={arrow.categoryId} arrow={arrow} />
        ))}
      {minor && (
        <p className="pl-7.5 text-gi-dark-gray">
          {t`${minor}: prawie bez wpływu.`}
        </p>
      )}
      {none && (
        <p className="pl-7.5 text-gi-dark-gray">
          {t`${none}: nie wpływa na kompas.`}
        </p>
      )}
    </div>
  );
};
