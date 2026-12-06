import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import copyIcon from "@/assets/icons/copy.svg";
import playIcon from "@/assets/icons/play.svg";
import { PATHS } from "@/constants/paths";
import type { MyQuiz } from "@/types/my-quizzes";

import type { MyQuizMenuItem } from "../MyQuizMenu.types";

// What the "more" menu of a quiz offers besides its main action. A draft of
// this browser can be tried as a taker sees it; a quiz of the account can be
// copied into this browser, where the editor works on it.
export const getMyQuizMenuItems = (
  quiz: MyQuiz,
  i18n: I18n,
  onCopy: (quizId: string) => void,
): MyQuizMenuItem[] =>
  quiz.source === "device"
    ? [
        {
          key: "try",
          icon: playIcon,
          label: i18n._(msg`Wypróbuj`),
          to: PATHS.editorTry(quiz.id),
        },
      ]
    : [
        {
          key: "copy",
          icon: copyIcon,
          label: i18n._(msg`Kopia na tym urządzeniu`),
          onSelect: () => onCopy(quiz.id),
        },
      ];
