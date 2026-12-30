import gridIcon from "@/assets/icons/grid.svg";
import { QuizOptionPicture } from "@/components/shared/QuizOptionPicture/QuizOptionPicture";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  CHOSEN_TOPIC_CLASS_NAME,
  IDLE_TOPIC_CLASS_NAME,
  TOPIC_CLASS_NAME,
  TOPIC_PICTURE_CLASS_NAME,
} from "./QuizToolbarTopic.constants";
import type { QuizToolbarTopicProps } from "./QuizToolbarTopic.types";

// One topic of a quiz list: its picture and its name, pressed while the list
// is narrowed to it. The choice of all quizzes has a picture only on a
// phone, where every other one stands over its name.
export const QuizToolbarTopic = ({
  label,
  icon,
  isChosen,
  onClick,
}: QuizToolbarTopicProps) => (
  <button
    type="button"
    aria-pressed={isChosen}
    onClick={onClick}
    className={`${TOPIC_CLASS_NAME} ${icon ? "md:pr-3.5 md:pl-1.5" : "md:px-4"} ${isChosen ? CHOSEN_TOPIC_CLASS_NAME : IDLE_TOPIC_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
  >
    <span
      className={`${TOPIC_PICTURE_CLASS_NAME} ${isChosen ? "border-gi-primary" : "border-transparent"} ${icon ? "" : "md:hidden"}`}
    >
      {icon ? (
        <QuizOptionPicture icon={icon} />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-full items-center justify-center rounded-full bg-gi-primary text-white"
        >
          <span
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4.5 mask-contain`}
            style={getIconMaskStyle(gridIcon)}
          />
        </span>
      )}
    </span>
    <span className="max-w-full wrap-break-word hyphens-auto max-md:text-center">
      {label}
    </span>
  </button>
);
