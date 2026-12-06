import { Input } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import questionIcon from "@/assets/icons/question-circle.svg";
import { CategoryImportance } from "@/components/editor/CategoryImportance/CategoryImportance";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { CategoryCardProps } from "./CategoryCard.types";
import { CategoryDelete } from "./CategoryDelete/CategoryDelete";
import { CategoryVisibility } from "./CategoryVisibility/CategoryVisibility";

// One category of the panel: its name edited in place (red while empty),
// how many questions it has, the eye and the delete button, and under them
// its importance, whose name opens the glossary.
export const CategoryCard = ({
  category,
  onRename,
  onHiddenChange,
  onImportanceChange,
  onDelete,
}: CategoryCardProps) => {
  const { t } = useLingui();
  const name = category.name.trim() || t`bez nazwy`;

  return (
    <li
      data-category-id={category.id}
      className="flex flex-col gap-3 rounded-2xl border border-gi-ash p-3"
    >
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <Input
            aria-label={t`Nazwa kategorii`}
            placeholder={t`Nazwa kategorii`}
            value={category.name}
            isError={category.name.trim() === ""}
            onChange={onRename}
          />
        </div>
        <span className="flex shrink-0 items-center gap-1 text-sm leading-4.5 font-bold text-gi-primary/70">
          <span
            aria-hidden
            className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain text-gi-primary`}
            style={getIconMaskStyle(questionIcon)}
          />
          <span aria-hidden>{category.questionCount}</span>
          <span className="sr-only">
            <Trans>Pytania w kategorii: {category.questionCount}</Trans>
          </span>
        </span>
        <CategoryVisibility
          name={name}
          isHidden={category.isHidden}
          onChange={onHiddenChange}
        />
        <CategoryDelete name={name} onDelete={onDelete} />
      </div>
      <CategoryImportance
        value={category.importance}
        onChange={onImportanceChange}
        label={
          <GlossaryTerm entryId="category">
            <Trans>Znaczenie kategorii</Trans>
          </GlossaryTerm>
        }
      />
    </li>
  );
};
