import { useLingui } from "@lingui/react/macro";
import { ModuleFootControl } from "@/components/shared/ModuleFootControl/ModuleFootControl";
import type { CategoryItem } from "../HorizontalBarChartCategories.types";
import { HorizontalBarChartCategoryHeading } from "../HorizontalBarChartCategoryHeading/HorizontalBarChartCategoryHeading";
import { getCategoryMotionId } from "../utils/getCategoryMotionId";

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
    <ul className="-mb-4 flex flex-col gap-4">
      {categories.map(
        ({ key, name, leader, ranking, comparison, comparisons }) => (
          <li key={key} data-testid="horizontal-bar-chart-category">
            <div data-motion-id={getCategoryMotionId(key)}>
              <HorizontalBarChartCategoryHeading
                name={name}
                leader={leader}
                comparison={comparison}
                comparisons={comparisons}
              />
            </div>
            {ranking.length > 1 ? (
              <div className="-mx-4 flex">
                <ModuleFootControl
                  ref={registerControl?.(key)}
                  label={
                    name ? t`Pokaż kategorię: ${name}` : t`Pokaż kategorię`
                  }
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
        ),
      )}
    </ul>
  );
};
