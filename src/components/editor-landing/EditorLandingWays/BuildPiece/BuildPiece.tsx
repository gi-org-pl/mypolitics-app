import { useLingui } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { BuildPieceProps } from "./BuildPiece.types";

const OUTLINE_CLASS_NAME =
  "absolute inset-0 flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-3 text-center text-base leading-5 font-bold transition-[opacity,color,background-color,border-color] duration-300 ease-out motion-reduce:transition-none";

// One piece of the quiz, laid out from the start and hidden under a dashed
// outline until it is added, so adding it moves nothing around it. The next
// piece of a quiz made by hand is a button; the ones after it wait.
export const BuildPiece = ({
  label,
  isBuilt,
  isNext,
  isNamed,
  onAdd,
  className = "",
  outlineClassName = "",
  children,
}: BuildPieceProps) => {
  const { t } = useLingui();

  return (
    <div className={`relative min-w-0 ${className}`}>
      <div
        inert={!isBuilt}
        className={`h-full transition-[opacity,scale] duration-500 ease-out motion-reduce:transition-none ${isBuilt ? "" : "invisible scale-95 opacity-0"}`}
      >
        {children}
      </div>
      {!isBuilt &&
        (isNext ? (
          <button
            type="button"
            data-build-next
            aria-label={t`Dodaj: ${label}`}
            onClick={onAdd}
            className={`${OUTLINE_CLASS_NAME} cursor-pointer border-current bg-current/5 hover:bg-current/10 ${outlineClassName} ${FOCUS_CLASS_NAME}`}
          >
            <span
              aria-hidden="true"
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
              style={getIconMaskStyle(plusIcon)}
            />
            {label}
          </button>
        ) : (
          <div
            aria-hidden="true"
            className={`${OUTLINE_CLASS_NAME} border-current/25 ${outlineClassName}`}
          >
            <span className="opacity-60">{isNamed && label}</span>
          </div>
        ))}
    </div>
  );
};
