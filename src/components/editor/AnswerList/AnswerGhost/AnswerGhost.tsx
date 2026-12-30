import { useLingui } from "@lingui/react/macro";

import editIcon from "@/assets/icons/edit.svg";
import gripIcon from "@/assets/icons/grip.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { EDIT_ONLY_CLASS_NAME } from "@/constants/read-only";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { AnswerGhostProps } from "./AnswerGhost.types";

// The outline answer, always last: a dimmed grip and a dashed box with the
// pen mark and an empty field. What is typed into it becomes a new custom
// answer at the bottom, and the typing goes on there; the outline stays
// empty, under it.
export const AnswerGhost = ({ onAdd }: AnswerGhostProps) => {
  const { t } = useLingui();

  return (
    <div className={`${EDIT_ONLY_CLASS_NAME} flex items-start gap-1`}>
      <span
        aria-hidden
        className="flex h-10 w-6 shrink-0 items-center justify-center text-gi-light-gray-dark"
      >
        <span
          className={`${ICON_MASK_CLASS_NAME} h-4 w-3 mask-contain`}
          style={getIconMaskStyle(gripIcon)}
        />
      </span>
      <label
        className={`flex min-w-0 flex-1 cursor-text items-center gap-2 rounded-xl border border-dashed border-gi-ash py-2 ps-3 pe-2 focus-within:border-solid focus-within:border-gi-primary ${TINT_CLASS_NAME}`}
      >
        <span
          aria-hidden
          className="flex size-6 shrink-0 items-center justify-center rounded-full border border-gi-light-gray-dark text-gi-primary/70"
        >
          <span
            className={`${ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
            style={getIconMaskStyle(editIcon)}
          />
        </span>
        <input
          type="text"
          value=""
          aria-label={t`Dodaj odpowiedź`}
          placeholder={t`Dodaj odpowiedź`}
          onChange={(event) => onAdd(event.target.value)}
          className="h-6 min-w-0 flex-1 bg-transparent text-base leading-5 text-gi-primary outline-none placeholder:text-gi-primary/50"
        />
      </label>
    </div>
  );
};
