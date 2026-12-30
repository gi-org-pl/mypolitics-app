import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { useMenuPopover } from "@/utils/menu/useMenuPopover";

import { EditorGrip } from "../../EditorGrip/EditorGrip";
import type { QuestionCardHeadProps } from "./QuestionCardHead.types";
import { QuestionCategory } from "./QuestionCategory/QuestionCategory";
import { QuestionMenu } from "./QuestionMenu/QuestionMenu";

// The top row of a question card: the grip in a 40 px slot, "Pytanie n" -
// the rest of the row, which opens and closes the card - the category pill
// and the ⋯ menu. "Przenieś do kategorii" of the menu opens the pill's
// list. A quiz without categories has no pill, and a quiz in review keeps
// only the number.
export const QuestionCardHead = ({
  number,
  categoryId,
  categories,
  isExpanded,
  bodyId,
  isReadOnly,
  handleProps,
  onToggle,
  onCategoryChange,
  onDuplicate,
  onDelete,
}: QuestionCardHeadProps) => {
  const { t } = useLingui();
  const categoryMenu = useMenuPopover();
  const hasCategories = categories.length > 0;

  return (
    <div
      className={`flex items-center gap-1 border-b border-gi-ash py-1 pe-2 ${isReadOnly ? "ps-4" : ""}`}
    >
      {!isReadOnly && (
        <span className="flex size-10 shrink-0 items-center justify-center">
          {handleProps && <EditorGrip handleProps={handleProps} />}
        </span>
      )}
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={isExpanded ? bodyId : undefined}
        onClick={onToggle}
        className={`min-h-10 min-w-0 flex-1 cursor-pointer self-stretch rounded-lg text-left text-sm leading-4.5 font-bold wrap-break-word text-gi-primary/60 hover:text-gi-primary ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      >
        {t`Pytanie ${number}`}
      </button>
      {hasCategories && (
        <QuestionCategory
          number={number}
          categoryId={categoryId}
          categories={categories}
          menu={categoryMenu}
          isDisabled={isReadOnly}
          onPick={onCategoryChange}
        />
      )}
      {!isReadOnly && (
        <QuestionMenu
          number={number}
          canMove={hasCategories}
          onDuplicate={onDuplicate}
          onMove={categoryMenu.open}
          onDelete={onDelete}
        />
      )}
    </div>
  );
};
