import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { DraftStoreError } from "@/types/draft-store";

// "Ponów" and "Eksportuj" in the status line: bold underlined words in the
// line's own size, not buttons that would make the line taller.
export const ACTION_CLASS_NAME = `rounded-sm font-bold text-gi-primary underline underline-offset-2 ${FOCUS_CLASS_NAME}`;

// Why a send was not taken, where the author can act on it; any other
// refusal is "try again shortly" (NOT_SENT_TEXT).
export const NOT_SENT_TEXTS: Partial<
  Record<DraftStoreError, MessageDescriptor>
> = {
  "unsupported-language": msg`Nie wysłano: języka niemieckiego nie da się jeszcze wysłać`,
  "signed-out": msg`Nie wysłano: zaloguj się, żeby wysłać quiz do sprawdzenia`,
  "admin-account": msg`Nie wysłano: administrator zalogowany przez Google nie wysyła quizów - zaloguj się hasłem, żeby wysłać quiz do sprawdzenia`,
  "in-use": msg`Nie wysłano: quiz na koncie wciąż używa usuniętej orientacji lub kategorii - wyślij jeszcze raz`,
};

export const NOT_SENT_TEXT = msg`Nie wysłano do sprawdzenia - spróbuj za chwilę`;
