import { useLingui } from "@lingui/react/macro";
import type { Ref } from "react";
import { HorizontalBarChartRows } from "@/components/results/HorizontalBarChartRows/HorizontalBarChartRows";
import { ModuleFootControl } from "@/components/shared/ModuleFootControl/ModuleFootControl";
import type { RankedComparison } from "@/types/results";
import type { CategoryItem } from "../HorizontalBarChartCategories.types";
import { HorizontalBarChartCategoryHeading } from "../HorizontalBarChartCategoryHeading/HorizontalBarChartCategoryHeading";
import { getCategoryMotionId } from "../utils/getCategoryMotionId";

interface HorizontalBarChartOpenCategoryProps {
  category: CategoryItem;
  comparison?: RankedComparison;
  comparisons?: RankedComparison[];
  controlRef?: Ref<HTMLButtonElement>;
  onClose: () => void;
}

const DIVIDER_CLASS_NAME = "-mx-4 -mb-px border-b border-gi-ash px-4 pb-3";

export const HorizontalBarChartOpenCategory = ({
  category: { key, name, leader, rest },
  comparison,
  comparisons,
  controlRef,
  onClose,
}: HorizontalBarChartOpenCategoryProps) => {
  const { t } = useLingui();

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        {!leader && (
          <div className={DIVIDER_CLASS_NAME}>
            <div data-motion-id={getCategoryMotionId(key)}>
              <HorizontalBarChartCategoryHeading name={name} leader={null} />
            </div>
          </div>
        )}
        <ol className="relative flex flex-col gap-3">
          {leader && (
            <li className={DIVIDER_CLASS_NAME}>
              <div data-motion-id={getCategoryMotionId(key)}>
                <HorizontalBarChartCategoryHeading
                  name={name}
                  leader={leader}
                  comparison={comparison}
                  comparisons={comparisons}
                />
              </div>
            </li>
          )}
          <HorizontalBarChartRows
            ranking={rest}
            comparison={comparison}
            comparisons={comparisons}
          />
        </ol>
      </div>
      <div className="-mx-4 -mb-4 flex">
        <ModuleFootControl
          ref={controlRef}
          label={t`Wróć do kategorii`}
          isExpanded
          onClick={onClose}
        />
      </div>
    </div>
  );
};
