import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { AccountSyncState, DraftStoreError } from "@/types/draft-store";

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
  "in-use": msg`Nie wysłano: quiz na koncie wciąż używa usuniętej orientacji lub kategorii - wyślij jeszcze raz`,
  "not-ready": msg`Nie wysłano: quiz ma braki`,
};

export const NOT_SENT_TEXT = msg`Nie wysłano do sprawdzenia - spróbuj za chwilę`;

// Where a saved draft is kept, as the line says it: in this browser only, on
// the account, or here while the account waits for it.
export const SAVED_TEXTS: Partial<
  Record<
    AccountSyncState,
    { draft: MessageDescriptor; ready: MessageDescriptor }
  >
> = {
  saved: {
    draft: msg`Szkic · zapisano na koncie`,
    ready: msg`Gotowe do wysłania · zapisano na koncie`,
  },
  offline: {
    draft: msg`Szkic · zapisano na tym urządzeniu`,
    ready: msg`Gotowe do wysłania · zapisano na tym urządzeniu`,
  },
};

export const SAVED_TEXT = {
  draft: msg`Szkic · zapisano`,
  ready: msg`Gotowe do wysłania · zapisano`,
};
