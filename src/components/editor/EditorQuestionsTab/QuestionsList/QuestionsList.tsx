import { useLingui } from "@lingui/react/macro";

import { EditorSortableList } from "@/components/editor/EditorSortableList/EditorSortableList";
import { QuestionCard } from "@/components/editor/QuestionCard/QuestionCard";
import { useRemovalFocus } from "@/utils/dom/useRemovalFocus";
import { findEditorPlace } from "@/utils/editor/findEditorPlace";

import { QUESTIONS_LIST_ID } from "../EditorQuestionsTab.constants";
import { QuestionPanel } from "./QuestionPanel/QuestionPanel";
import type { QuestionsListProps } from "./QuestionsList.types";
import { useQuestionActions } from "./utils/useQuestionActions";

// The questions of Pytania the search and chip leave, each a card moved by
// its grip, one open at a time. The open card shows its answers or their
// matching in the sub-tab chosen; a quiz waiting for review is read here,
// its cards open, nothing changes. A deleted question leaves the focus to
// the card beside it, the last one to the tab.
export const QuestionsList = ({
  questions,
  categories,
  issues,
  expandedId,
  tab,
  groups,
  orientations,
  isReadOnly,
  onExpandedChange,
  onTabChange,
}: QuestionsListProps) => {
  const { t } = useLingui();
  const actions = useQuestionActions();
  const ids = questions.map(({ id }) => id);
  const removal = useRemovalFocus(ids, findEditorPlace);

  return (
    <EditorSortableList
      listId={QUESTIONS_LIST_ID}
      ids={ids}
      getLabel={(id) =>
        t`Pytanie ${questions.find((question) => question.id === id)?.number}`
      }
      onReorder={(next) => actions.reorder(ids, next)}
      renderItem={(id, controls) => {
        const question = questions.find((each) => each.id === id);

        return question ? (
          <QuestionCard
            question={question}
            categories={categories}
            issues={issues.get(id)}
            isExpanded={expandedId === id}
            tab={tab}
            isReadOnly={isReadOnly}
            controls={isReadOnly ? undefined : controls}
            renderPanel={(panel) => (
              <QuestionPanel
                questionId={id}
                panel={panel}
                groups={groups}
                orientations={orientations}
                isReadOnly={isReadOnly}
                actions={actions}
              />
            )}
            onExpandedChange={(isExpanded) => onExpandedChange(id, isExpanded)}
            onTabChange={onTabChange}
            onTextChange={(text) => actions.setText(id, text)}
            onExplanationChange={(text) => actions.setExplanation(id, text)}
            onCategoryChange={(categoryId) =>
              actions.setCategory(id, categoryId)
            }
            onDuplicate={() => actions.duplicate(id)}
            onDelete={() => {
              removal.expect(id);
              actions.remove(id);
            }}
          />
        ) : null;
      }}
    />
  );
};
