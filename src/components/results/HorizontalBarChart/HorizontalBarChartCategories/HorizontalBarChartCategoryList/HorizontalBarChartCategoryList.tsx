import { useLingui } from "@lingui/react/macro";

import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import { HorizontalBarChartControl } from "../../HorizontalBarChartControl/HorizontalBarChartControl";
import type { CategoryItem } from "../HorizontalBarChartCategories.types";
import { HorizontalBarChartCategoryHeading } from "../HorizontalBarChartCategoryHeading/HorizontalBarChartCategoryHeading";

interface HorizontalBarChartCategoryListProps {
  categories: CategoryItem[];
  registerControl?: (key: string) => (node: HTMLButtonElement | null) => void;
  onOpen: (key: string) => void;
}

export const HorizontalBarChartCategoryList = ({
  categories,
  registerControl,
  onOpen,
}: HorizontalBarChartCategoryListProps) => {
  const { t } = useLingui();

  return (
    <ul className={`-mb-4 flex flex-col gap-4 ${FADE_IN_CLASS_NAME}`}>
      {categories.map(({ key, name, leader, ranking, comparison }) => (
        <li key={key} data-testid="horizontal-bar-chart-category">
          <HorizontalBarChartCategoryHeading
            name={name}
            leader={leader}
            comparison={comparison}
          />
          {ranking.length > 1 ? (
            <div className="-mx-4 flex">
              <HorizontalBarChartControl
                ref={registerControl?.(key)}
                label={name ? t`Pokaż kategorię: ${name}` : t`Pokaż kategorię`}
                isExpanded={false}
                isQuiet
                hasDivider
                onClick={() => onOpen(key)}
              />
            </div>
          ) : (
            <div className="-mx-4 h-4 rounded-b-2xl border-b border-gi-ash" />
          )}
        </li>
      ))}
    </ul>
  );
};
