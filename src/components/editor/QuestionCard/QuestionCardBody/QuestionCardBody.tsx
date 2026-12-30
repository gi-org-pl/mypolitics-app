import { Tabs } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";

import type { QuestionCardTab } from "../QuestionCard.types";
import {
  QUESTION_CARD_TABS,
  QUESTION_CARD_TABS_CLASS_NAME,
} from "./QuestionCardBody.constants";
import type { QuestionCardBodyProps } from "./QuestionCardBody.types";
import { QuestionCardTabLabel } from "./QuestionCardTabLabel/QuestionCardTabLabel";
import { QuestionExplanation } from "./QuestionExplanation/QuestionExplanation";

// What an open question card shows under its text: the sub-tabs Odpowiedzi,
// Dopasowanie and Opis, sharing the width - Athena's tab list with its
// roles and keys, the open one bold over a 2 px line - and the open one's
// panel. Athena names a tab and its panel after the value on the whole
// page, so the values carry the question's id.
export const QuestionCardBody = ({
  id,
  questionId,
  number,
  tab,
  explanation,
  isReadOnly,
  renderPanel,
  onTabChange,
  onExplanationChange,
}: QuestionCardBodyProps) => {
  const { t, i18n } = useLingui();
  const panel = getTabPanelIdentity(`${questionId}-${tab}`);

  return (
    <div id={id} className="flex flex-col">
      <Tabs
        isFullWidth
        aria-label={t`Części pytania ${number}`}
        value={`${questionId}-${tab}`}
        // Athena reports the value of one of the items given below.
        onValueChange={(value) =>
          onTabChange(value.slice(questionId.length + 1) as QuestionCardTab)
        }
        items={QUESTION_CARD_TABS.map((each) => ({
          value: `${questionId}-${each.key}`,
          label: (
            <QuestionCardTabLabel icon={each.icon} label={i18n._(each.label)} />
          ),
        }))}
        className={QUESTION_CARD_TABS_CLASS_NAME}
      />
      <div
        role="tabpanel"
        id={panel.id}
        aria-labelledby={panel.labelledBy}
        inert={isReadOnly}
        data-read-only={isReadOnly || undefined}
        className="flex flex-col gap-2 p-3"
      >
        {tab === "explanation" ? (
          <QuestionExplanation
            value={explanation}
            onChange={onExplanationChange}
          />
        ) : (
          renderPanel(tab)
        )}
      </div>
    </div>
  );
};
