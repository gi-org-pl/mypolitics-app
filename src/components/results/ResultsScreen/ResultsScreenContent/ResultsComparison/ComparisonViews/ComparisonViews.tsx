import { useLingui } from "@lingui/react/macro";

import { PillTabs } from "@/components/results/PillTabs/PillTabs";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";
import { ComparisonView } from "../ResultsComparison.types";
import { ComparisonInsights } from "./ComparisonInsights/ComparisonInsights";
import {
  COMPARISON_VIEW_CONTENT,
  COMPARISON_VIEW_LABELS,
} from "./ComparisonViews.constants";
import type { ComparisonViewsProps } from "./ComparisonViews.types";

// What a running comparison shows under the summary: the cards of where
// the people agree and differ most, then the view that is chosen, of the
// views this comparison has. The footer of a card opens the questions. A comparison with several views
// has a switch above it - a tab list - and a line that reaches both edges of
// the sheet under the switch, as the design draws it; a comparison with one
// view shows it with no switch, and one with none shows nothing.
//
// Only the chosen view is in the page: what a view keeps for itself - a
// search, an opened row - lasts while that view is shown.
export const ComparisonViews = ({
  comparison,
  onViewChange,
  onShowQuestions,
  onQuestionFilterChange,
  onPairOpen,
  ...taker
}: ComparisonViewsProps) => {
  const { i18n, t } = useLingui();
  const { views, view } = comparison;

  if (view === undefined) return null;

  const View = COMPARISON_VIEW_CONTENT[view];
  const hasSwitch = views.length > 1;
  const { id, labelledBy } = getTabPanelIdentity(view);

  return (
    <div className="flex w-full min-w-0 flex-col gap-4 @[44rem]:gap-6">
      <ComparisonInsights
        {...taker}
        comparison={comparison}
        onShowQuestions={
          onShowQuestions ?? (() => onViewChange(ComparisonView.Questions))
        }
      />
      {hasSwitch && (
        <>
          <PillTabs
            label={t`Widok porównania`}
            tabs={views.map((value) => ({
              value,
              label: i18n._(COMPARISON_VIEW_LABELS[value]),
            }))}
            value={view}
            onChange={onViewChange}
          />
          <div className="-mx-(--results-panel-padding) border-t border-gi-dark-ash" />
        </>
      )}
      <div
        key={view}
        role={hasSwitch ? "tabpanel" : undefined}
        id={hasSwitch ? id : undefined}
        aria-labelledby={hasSwitch ? labelledBy : undefined}
        className={`min-w-0 ${FADE_IN_CLASS_NAME}`}
      >
        <View
          {...taker}
          comparison={comparison}
          onQuestionFilterChange={onQuestionFilterChange}
          onPairOpen={onPairOpen}
        />
      </div>
    </div>
  );
};
