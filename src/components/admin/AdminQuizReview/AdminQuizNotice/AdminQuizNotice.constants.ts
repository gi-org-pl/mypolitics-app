import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { AdminQuizNotice } from "@/types/admin";

// What the review view says after a step.
export const NOTICE_TEXTS: Record<AdminQuizNotice, MessageDescriptor> = {
  approve: msg`Quiz zatwierdzony. Przyjmuje już odpowiedzi.`,
  "send-back": msg`Quiz wrócił do autora z uwagami.`,
  unpublish: msg`Quiz wycofany z publikacji. Wrócił do autora jako szkic.`,
  owner: msg`Autor przypisany.`,
  conflict: msg`Status quizu zmienił się w międzyczasie. Pokazujemy aktualny.`,
};
