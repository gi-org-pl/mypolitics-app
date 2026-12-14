import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { AdminQuizNotice } from "@/types/admin";

// What the review view says after a step.
export const NOTICE_TEXTS: Record<AdminQuizNotice, MessageDescriptor> = {
  approve: msg`Quiz opublikowany. Przyjmuje już odpowiedzi.`,
  "send-back": msg`Quiz wrócił do autora z uwagami.`,
  reject: msg`Quiz odrzucony. Autor zobaczy powód.`,
  remove: msg`Quiz usunięty z publikacji. Nie przyjmuje już odpowiedzi.`,
  owner: msg`Autor ustawiony.`,
  "owner-cleared": msg`Quiz jest teraz bez autora.`,
  conflict: msg`Status quizu zmienił się w międzyczasie. Pokazujemy aktualny.`,
  "editor-failed": msg`Nie udało się otworzyć quizu w edytorze. Spróbuj za chwilę.`,
};
