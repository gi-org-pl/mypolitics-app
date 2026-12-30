import { useLingui } from "@lingui/react/macro";

import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { EditorOrientationPool } from "@/components/editor/EditorOrientationPool/EditorOrientationPool";
import { GhostQuestion } from "@/components/editor/GhostQuestion/GhostQuestion";
import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";

import { QuestionsCategories } from "./QuestionsCategories/QuestionsCategories";
import { QuestionsFilter } from "./QuestionsFilter/QuestionsFilter";
import { QuestionsList } from "./QuestionsList/QuestionsList";
import { useQuestionsTab } from "./utils/useQuestionsTab";

// Pytania: every question of the quiz in one list, with the search and the
// category chips over it and the outline question that starts the next one
// under it. On a computer the orientations are a side panel beside the list,
// their pills dragged onto the answers of the open card, and "Kategorie"
// opens the categories in their place; on a phone there is no pool (an
// answer's "+" picks orientations) and the categories open full screen.
// While the quiz waits for review its questions are read, not changed, and
// take the whole width: there is nothing to drag.
export const EditorQuestionsTab = () => {
  const { t } = useLingui();
  const tab = useQuestionsTab();

  return (
    <EditorDragAndDrop
      onDrop={tab.onDrop}
      renderOverlay={(dragged) =>
        dragged.kind === "orientation" ? (
          <OrientationPill
            orientation={
              tab.orientations.get(dragged.orientationId) ?? {
                name: dragged.label,
              }
            }
            variant="dragged"
          />
        ) : null
      }
    >
      <div
        className={`grid grid-cols-1 gap-4 md:items-start md:gap-x-6 ${tab.isReadOnly ? "" : "md:grid-cols-[minmax(0,1fr)_23rem]"}`}
      >
        <div className="flex min-w-0 flex-col gap-3">
          <QuestionsFilter
            filter={tab.view.filter}
            total={tab.questions.length}
            chips={tab.chips}
            canEditCategories={!tab.isReadOnly}
            onSearchChange={tab.view.setSearch}
            onCategoryChange={tab.view.setCategoryId}
            onOpenCategories={tab.view.openCategories}
          />
          <QuestionsList
            questions={tab.shown}
            categories={tab.categories}
            issues={tab.issues}
            expandedId={tab.view.expandedId}
            tab={tab.view.tab}
            groups={tab.groups}
            orientations={tab.orientations}
            isReadOnly={tab.isReadOnly}
            onExpandedChange={tab.view.setExpanded}
            onTabChange={tab.view.setTab}
          />
          {tab.questions.length > 0 && tab.shown.length === 0 && (
            <p className="px-1 text-sm leading-5 text-gi-dark-gray">{t`Żadne pytanie nie pasuje do wyszukiwania.`}</p>
          )}
          {!tab.isReadOnly && (
            <GhostQuestion
              key={tab.questions.length}
              number={tab.questions.length + 1}
              categories={tab.categories}
              filterCategoryId={tab.view.filter.categoryId}
              onCreate={tab.createQuestion}
            />
          )}
        </div>
        {tab.view.isCategoriesOpen && !tab.isReadOnly ? (
          <QuestionsCategories onClose={tab.view.closeCategories} />
        ) : (
          !tab.isPhone &&
          !tab.isReadOnly && (
            <EditorOrientationPool groups={tab.groups} isPhone={false} />
          )
        )}
      </div>
    </EditorDragAndDrop>
  );
};
