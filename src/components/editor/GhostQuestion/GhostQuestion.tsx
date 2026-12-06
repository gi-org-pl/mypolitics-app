import { useLingui } from "@lingui/react/macro";

import gripIcon from "@/assets/icons/grip.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { GhostQuestionProps } from "./GhostQuestion.types";
import { GhostQuestionCategory } from "./GhostQuestionCategory/GhostQuestionCategory";
import { useGhostCategory } from "./utils/useGhostCategory";

// The outline question, always last in the list and the only card of an
// empty quiz: a dashed card with the number the new question will have, a
// dashed category pill and an empty field. What is typed into it becomes a
// new question in the category of the pill - the filtered one unless
// another is picked - and the typing goes on in that question's card; the
// outline stays empty, under it.
export const GhostQuestion = ({
  number,
  categories,
  filterCategoryId,
  onCreate,
}: GhostQuestionProps) => {
  const { t } = useLingui();
  const category = useGhostCategory(categories, filterCategoryId);

  return (
    <div
      className={`w-full rounded-2xl border-[1.5px] border-dashed border-gi-gray bg-white/60 has-[input:focus]:border-solid has-[input:focus]:border-gi-primary ${TINT_CLASS_NAME}`}
    >
      <div className="flex items-center gap-1 border-b border-dashed border-gi-gray/60 py-1 pe-2">
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center text-gi-light-gray-dark"
        >
          <span
            className={`${ICON_MASK_CLASS_NAME} h-4 w-3 mask-contain`}
            style={getIconMaskStyle(gripIcon)}
          />
        </span>
        <span className="min-w-0 flex-1 text-sm leading-4.5 font-bold text-gi-primary/45">
          {t`Pytanie ${number}`}
        </span>
        <GhostQuestionCategory
          categories={categories}
          categoryId={category.categoryId}
          onPick={category.pick}
        />
      </div>
      <label className="flex cursor-text px-4 py-3.5">
        <input
          type="text"
          value=""
          aria-label={t`Treść nowego pytania`}
          placeholder={t`Wpisz treść nowego pytania`}
          onChange={(event) => {
            onCreate({
              text: event.target.value,
              categoryId: category.categoryId,
            });
            category.reset();
          }}
          className="h-4.75 w-full min-w-0 bg-transparent text-base leading-4.75 font-bold text-gi-primary outline-none placeholder:text-gi-primary/45"
        />
      </label>
    </div>
  );
};
