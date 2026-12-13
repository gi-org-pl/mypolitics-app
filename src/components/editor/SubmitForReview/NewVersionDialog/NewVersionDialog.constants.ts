import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { DraftStoreError } from "@/types/draft-store";

// Why the new version was not made, where the admin can act on it; any other
// refusal is "try again shortly" (VERSION_FAILED_TEXT).
export const VERSION_FAILURE_TEXTS: Partial<
  Record<DraftStoreError, MessageDescriptor>
> = {
  "source-changed": msg`Quiz zmienił się w międzyczasie: nie jest już opublikowany albo ma innego autora.`,
  "languages-changed": msg`Nowa wersja musi mieć te same języki co opublikowany quiz. Zapisz zmiany jako nowy quiz.`,
  "unsupported-language": msg`Języka niemieckiego nie da się jeszcze wysłać.`,
  "signed-out": msg`Sesja wygasła. Zaloguj się ponownie przez Google.`,
  conflict: msg`Szkic zmienił się w innej karcie. Odśwież stronę.`,
};

export const VERSION_FAILED_TEXT = msg`Nie udało się. Spróbuj za chwilę.`;

// Said before the failure when the step before it made the admin the quiz's
// owner: that stays, and the next try skips it.
export const OWNER_ASSIGNED_TEXT = msg`Jesteś już autorem tego quizu.`;
