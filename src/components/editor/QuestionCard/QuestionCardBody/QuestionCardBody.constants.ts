import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import alignLeftIcon from "@/assets/icons/align-left.svg";
import linkIcon from "@/assets/icons/link.svg";
import speechBubbleIcon from "@/assets/icons/speech-bubble.svg";
import { PILL_TAB_FOCUS_CLASS_NAME } from "@/constants/tabs";
import type { QuestionCardTab } from "../QuestionCard.types";

// Athena's underlined tab list, the card's way: 44 px tabs sharing the
// width over a 1 px line in the card's ash, the open one in primary over a
// 2 px marker that sits on that line, the others dimmed.
const TAB_CLASS_NAME =
  "[&>[role=tab]]:h-11 [&>[role=tab]]:gap-2 [&>[role=tab]]:px-2 [&>[role=tab]]:py-0 [&>[role=tab]]:text-sm [&>[role=tab]]:leading-4.5 [&>[role=tab][aria-selected=false]]:text-gi-primary/55 [&>[role=tab][aria-selected=false]:hover]:text-gi-primary forced-colors:[&>[role=tab][aria-selected=true]]:underline";

const MARKER_CLASS_NAME =
  "[&>[aria-hidden=true]]:bottom-[-1px] [&>[aria-hidden=true]]:h-0.5";

export const QUESTION_CARD_TABS_CLASS_NAME = `border-b! border-gi-ash! ${TAB_CLASS_NAME} ${MARKER_CLASS_NAME} ${PILL_TAB_FOCUS_CLASS_NAME}`;

// The sub-tabs of an expanded card, in their order, with their names and
// the icons they have on a computer.
export const QUESTION_CARD_TABS: readonly {
  key: QuestionCardTab;
  label: MessageDescriptor;
  icon: string;
}[] = [
  { key: "answers", label: msg`Odpowiedzi`, icon: speechBubbleIcon },
  { key: "matching", label: msg`Dopasowanie`, icon: linkIcon },
  { key: "explanation", label: msg`Opis`, icon: alignLeftIcon },
];
