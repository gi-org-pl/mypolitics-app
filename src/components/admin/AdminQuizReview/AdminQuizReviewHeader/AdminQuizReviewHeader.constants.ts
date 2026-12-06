import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { AdminQuizMove } from "@/types/admin";

// The button of each move: approving is the primary action, the others are
// outlined.
export const MOVE_BUTTONS: Record<
  AdminQuizMove,
  { label: MessageDescriptor; type: "primary" | "outlined" }
> = {
  approve: { label: msg`Zatwierdź`, type: "primary" },
  "send-back": { label: msg`Odeślij do poprawy`, type: "outlined" },
  unpublish: { label: msg`Wycofaj z publikacji`, type: "outlined" },
};
