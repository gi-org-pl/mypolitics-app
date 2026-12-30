import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import closeIcon from "@/assets/icons/close.svg";
import eyeOffIcon from "@/assets/icons/eye-off.svg";
import sendIcon from "@/assets/icons/send.svg";
import undoIcon from "@/assets/icons/undo.svg";
import type { AdminQuizMove } from "@/types/admin";

// The button of each move: publishing is the primary action, the others are
// outlined. The icon is for the menu of a phone, where a move that turns the
// quiz down is red.
export const MOVE_BUTTONS: Record<
  AdminQuizMove,
  {
    label: MessageDescriptor;
    type: "primary" | "outlined";
    icon: string;
    isDanger?: boolean;
  }
> = {
  approve: { label: msg`Opublikuj`, type: "primary", icon: sendIcon },
  "send-back": {
    label: msg`Odeślij do poprawy`,
    type: "outlined",
    icon: undoIcon,
  },
  reject: {
    label: msg`Odrzuć`,
    type: "outlined",
    icon: closeIcon,
    isDanger: true,
  },
  remove: {
    label: msg`Usuń z publikacji`,
    type: "outlined",
    icon: eyeOffIcon,
    isDanger: true,
  },
};
