import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import closeIcon from "@/assets/icons/close.svg";
import { SlideConfirmModal } from "@/components/shared/SlideConfirmModal/SlideConfirmModal";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { focusElement } from "@/utils/dom/focusElement";
import { useRemovalFocus } from "@/utils/dom/useRemovalFocus";
import { useDeleteConfirmation } from "@/utils/editor/useDeleteConfirmation";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { CategoriesPanelProps } from "./CategoriesPanel.types";
import { CategoryAdd } from "./CategoryAdd/CategoryAdd";
import { CategoryCard } from "./CategoryCard/CategoryCard";
import { CategoryDeleteDescription } from "./CategoryDeleteDescription/CategoryDeleteDescription";
import { useNewCategoryFocus } from "./utils/useNewCategoryFocus";

// The quiz's categories, opened from "Kategorie" over the question list: a
// side panel in the place of the orientations on a computer, a full-screen
// sheet on a phone. Every category has its name, its number of questions,
// the eye that hides it from the taker, the delete button and its
// importance; "Dodaj kategorię" adds an empty one at the end and puts the
// focus in its name. A delete asks first, with the shared slider. The panel
// takes the focus when it opens and when a category is deleted; Escape and
// the cross close it.
export const CategoriesPanel = ({
  categories,
  onRename,
  onHiddenChange,
  onImportanceChange,
  onDelete,
  onAdd,
  onClose,
}: CategoriesPanelProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const ids = categories.map(({ id }) => id);
  const removal = useRemovalFocus(ids, () =>
    document.getElementById(headingId)?.closest("section"),
  );
  const deletion = useDeleteConfirmation((id) => {
    removal.expect(id);
    onDelete(id);
  });
  const newCategory = useNewCategoryFocus(ids);
  const deleted = categories.find(({ id }) => id === deletion.pending);

  return (
    <section
      ref={focusElement}
      tabIndex={-1}
      aria-labelledby={headingId}
      onKeyDown={(event) => {
        if (event.key === "Escape" && deletion.pending === null) onClose();
      }}
      className="fixed inset-0 z-40 flex flex-col gap-3 overflow-y-auto bg-white p-4 outline-none md:static md:z-auto md:w-full md:overflow-visible md:rounded-2xl"
    >
      <header className="flex items-center gap-2">
        <h2
          id={headingId}
          className="min-w-0 flex-1 text-base leading-4.75 font-bold text-gi-primary"
        >
          <Trans>Kategorie</Trans>
        </h2>
        <button
          type="button"
          aria-label={t`Zamknij kategorie`}
          onClick={onClose}
          className={`flex size-10 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        >
          <span
            aria-hidden
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
            style={getIconMaskStyle(closeIcon)}
          />
        </button>
      </header>
      {categories.length > 0 && (
        <ul ref={newCategory.listRef} className="flex flex-col gap-3">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onRename={(name) => onRename(category.id, name)}
              onHiddenChange={(isHidden) =>
                onHiddenChange(category.id, isHidden)
              }
              onImportanceChange={(importance) =>
                onImportanceChange(category.id, importance)
              }
              onDelete={() => deletion.ask(category.id)}
            />
          ))}
        </ul>
      )}
      <CategoryAdd
        onAdd={() => {
          newCategory.expect();
          onAdd();
        }}
      />
      <SlideConfirmModal
        isOpen={deleted !== undefined}
        title={
          deleted?.name.trim()
            ? t`Usunąć kategorię „${deleted.name}”?`
            : t`Usunąć kategorię bez nazwy?`
        }
        description={
          deleted && (
            <CategoryDeleteDescription
              questionCount={deleted.questionCount}
              axisCount={deleted.axisCount}
            />
          )
        }
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />
    </section>
  );
};
