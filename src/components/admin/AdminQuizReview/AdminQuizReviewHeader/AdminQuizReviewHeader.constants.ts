import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { AdminQuizMove } from "@/types/admin";

// The button of each move: publishing is the primary action, the others are
// outlined.
export const MOVE_BUTTONS: Record<
  AdminQuizMove,
  { label: MessageDescriptor; type: "primary" | "outlined" }
> = {
  approve: { label: msg`Opublikuj`, type: "primary" },
  "send-back": { label: msg`Odeślij do poprawy`, type: "outlined" },
  reject: { label: msg`Odrzuć`, type: "outlined" },
  remove: { label: msg`Usuń z publikacji`, type: "outlined" },
};
