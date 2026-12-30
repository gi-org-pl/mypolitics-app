import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import checkIcon from "@/assets/icons/check.svg";
import { QuizOptionPicture } from "@/components/shared/QuizOptionPicture/QuizOptionPicture";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuizToolbarMenuOptionProps } from "./QuizToolbarMenuOption.types";

// One option of a menu of the toolbar: its picture, its name and how many
// quizzes it lists (read out as "(2 quizy)"), or a check mark while it is
// chosen. An option that would list nothing is faded and does not react; it
// can still be focused, so taking such a choice back does not drop the focus
// of a keyboard user.
export const QuizToolbarMenuOption = ({
  label,
  icon,
  count,
  isChosen,
  onClick,
}: QuizToolbarMenuOptionProps) => {
  const { t } = useLingui();
  const isIdle = count === 0 && !isChosen;

  return (
    <button
      type="button"
      aria-pressed={isChosen}
      aria-disabled={isIdle}
      onClick={isIdle ? undefined : onClick}
      className={`flex min-h-11 w-full items-center gap-3 rounded-full py-1.5 pr-4 pl-1.5 text-left text-base leading-5.5 font-bold text-gi-primary transition-colors duration-200 ${isIdle ? "cursor-not-allowed opacity-40" : "cursor-pointer hover:bg-gi-ash"} ${isChosen ? "bg-gi-ash" : ""} ${FOCUS_CLASS_NAME}`}
    >
      <span className="flex size-8 shrink-0">
        <QuizOptionPicture icon={icon} />
      </span>
      <span className="min-w-0 flex-1">{label}</span>
      {isChosen && (
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
          style={getIconMaskStyle(checkIcon)}
        />
      )}
      {!isChosen && count !== undefined && (
        <>
          <span
            aria-hidden="true"
            className="text-sm font-normal text-gi-dark-gray"
          >
            {count}
          </span>
          <span className="sr-only">
            {t({
              message: plural(count, {
                one: "(# quiz)",
                few: "(# quizy)",
                many: "(# quizów)",
                other: "(# quizu)",
              }),
            })}
          </span>
        </>
      )}
    </button>
  );
};
