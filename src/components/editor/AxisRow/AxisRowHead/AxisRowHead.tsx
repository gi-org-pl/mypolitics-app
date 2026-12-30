import { useLingui } from "@lingui/react/macro";

import trashIcon from "@/assets/icons/trash.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { AxisCategory } from "../../AxisCategory/AxisCategory";
import { AxisTypeSelect } from "../../AxisTypeSelect/AxisTypeSelect";
import { EditorGrip } from "../../EditorGrip/EditorGrip";
import type { AxisRowHeadProps } from "./AxisRowHead.types";
import { AxisTitleField } from "./AxisTitleField/AxisTitleField";

// The head of an axis row. On a computer one line: the grip, the title, the
// category pill, then the type and the 40 px trash at the far end. On a
// phone the grip, the title and the trash, with the category and the type
// on a second line under them.
export const AxisRowHead = ({
  title,
  kind,
  category,
  categories,
  handleProps,
  onRename,
  onCategoryChange,
  onKindChange,
  onDelete,
}: AxisRowHeadProps) => {
  const { t } = useLingui();
  const name = title || t`Nowa oś`;

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
      {handleProps && <EditorGrip handleProps={handleProps} />}
      <AxisTitleField title={title} onRename={onRename} />
      <div className="order-last flex basis-full flex-wrap items-center justify-between gap-2 md:order-none md:contents">
        <AxisCategory
          categories={categories}
          value={category}
          onChange={onCategoryChange}
        />
        <span aria-hidden className="hidden md:block md:flex-1" />
        <AxisTypeSelect value={kind} onChange={onKindChange} />
      </div>
      <button
        type="button"
        aria-label={t`Usuń oś: ${name}`}
        title={t`Usuń oś`}
        onClick={onDelete}
        className={`ms-auto flex size-10 shrink-0 items-center justify-center rounded-full border border-gi-dark-ash bg-white text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME} ${EDIT_ONLY_CLASS_NAME}`}
      >
        <span
          aria-hidden
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-5 mask-contain`}
          style={getIconMaskStyle(trashIcon)}
        />
      </button>
    </div>
  );
};
