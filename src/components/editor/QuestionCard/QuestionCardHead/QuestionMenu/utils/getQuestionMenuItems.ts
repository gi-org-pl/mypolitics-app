import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import arrowRightIcon from "@/assets/icons/arrow-right.svg";
import copyIcon from "@/assets/icons/copy.svg";
import trashIcon from "@/assets/icons/trash.svg";

import type {
  QuestionMenuItem,
  QuestionMenuProps,
} from "../QuestionMenu.types";

// What a question's ⋯ menu offers, in order: duplicate, move to another
// category - only where the quiz has categories - and delete, in red.
export const getQuestionMenuItems = (
  i18n: I18n,
  { canMove, onDuplicate, onMove, onDelete }: Omit<QuestionMenuProps, "number">,
): QuestionMenuItem[] => [
  {
    key: "duplicate",
    icon: copyIcon,
    label: i18n._(msg`Duplikuj pytanie`),
    onSelect: onDuplicate,
  },
  ...(canMove
    ? [
        {
          key: "move",
          icon: arrowRightIcon,
          label: i18n._(msg`Przenieś do kategorii`),
          onSelect: onMove,
        },
      ]
    : []),
  {
    key: "delete",
    icon: trashIcon,
    label: i18n._(msg`Usuń pytanie`),
    isDanger: true,
    onSelect: onDelete,
  },
];
