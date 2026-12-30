import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SlideConfirmModal } from "@/components/shared/SlideConfirmModal/SlideConfirmModal";
import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { useDeleteConfirmation } from "@/utils/editor/useDeleteConfirmation";

import { EditorNotice } from "../EditorNotice/EditorNotice";
import type { QuestionCardProps } from "./QuestionCard.types";
import { QuestionCardBody } from "./QuestionCardBody/QuestionCardBody";
import { QuestionCardHead } from "./QuestionCardHead/QuestionCardHead";
import { QuestionDeleteDescription } from "./QuestionDeleteDescription/QuestionDeleteDescription";
import { QuestionTextField } from "./QuestionTextField/QuestionTextField";

// One question of Pytania as a card: the top row - the grip, "Pytanie n"
// that opens and closes the card, the category pill and the ⋯ menu - then
// what the question still misses, on a red band, and its text, typed in
// place. Typing into a closed card opens it. An open card has a primary
// edge and its sub-tabs: the answers and their matching come from the list,
// the explanation for the taker is the card's own. Only the open card
// renders them, so a quiz of 500 questions stays light. A card with an
// item of its own in "Do uzupełnienia" has a red edge while it is closed.
// A quiz in review is shown dimmed: its cards open, nothing changes. A view
// that is all read-only shows them plain, with the variable of the opacity.
export const QuestionCard = ({
  question,
  categories,
  issues = [],
  isExpanded,
  tab,
  isReadOnly = false,
  controls,
  renderPanel,
  onExpandedChange,
  onTabChange,
  onTextChange,
  onExplanationChange,
  onCategoryChange,
  onDuplicate,
  onDelete,
}: QuestionCardProps) => {
  const { t } = useLingui();
  const bodyId = useId();
  const deletion = useDeleteConfirmation(onDelete);
  const edge = isExpanded
    ? "border-gi-primary ring-1 ring-gi-primary ring-inset"
    : issues.length > 0
      ? "border-gi-red/40"
      : "border-gi-ash";

  return (
    <div
      ref={controls?.setNodeRef}
      style={controls?.style}
      role="group"
      aria-label={t`Pytanie ${question.number}`}
      {...{ [EDITOR_ENTITY_ATTRIBUTE]: question.id }}
      className={`flex w-full flex-col rounded-2xl border bg-white ${edge} ${controls?.isDragging ? "opacity-40" : ""} ${isReadOnly ? "opacity-[var(--editor-read-only-opacity,0.55)]" : ""} ${TINT_CLASS_NAME}`}
    >
      <QuestionCardHead
        number={question.number}
        categoryId={question.categoryId}
        categories={categories}
        isExpanded={isExpanded}
        bodyId={bodyId}
        isReadOnly={isReadOnly}
        handleProps={controls?.handleProps}
        onToggle={() => onExpandedChange(!isExpanded)}
        onCategoryChange={onCategoryChange}
        onDuplicate={onDuplicate}
        onDelete={() => deletion.ask(question.id)}
      />
      {issues.map((issue) => (
        <EditorNotice key={issue}>{issue}</EditorNotice>
      ))}
      <QuestionTextField
        text={question.text}
        isReadOnly={isReadOnly}
        onChange={onTextChange}
        onFocus={() => {
          if (!isExpanded) onExpandedChange(true);
        }}
      />
      {isExpanded && (
        <QuestionCardBody
          id={bodyId}
          questionId={question.id}
          number={question.number}
          tab={tab}
          explanation={question.explanation}
          isReadOnly={isReadOnly}
          renderPanel={renderPanel}
          onTabChange={onTabChange}
          onExplanationChange={onExplanationChange}
        />
      )}
      <SlideConfirmModal
        isOpen={deletion.pending !== null}
        title={t`Usunąć pytanie ${question.number}?`}
        description={
          <QuestionDeleteDescription
            text={question.text}
            answerCount={question.answerCount}
          />
        }
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />
    </div>
  );
};
