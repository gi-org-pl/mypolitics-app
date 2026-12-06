import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import lockIcon from "@/assets/icons/lock.svg";
import resetIcon from "@/assets/icons/reset.svg";
import type { AdminAccountDialog } from "@/types/admin";

export interface AccountDialogTexts {
  title: MessageDescriptor;
  description?: MessageDescriptor; // what follows, as the API does it
  confirm: MessageDescriptor; // the button, or the words on the slide
  icon?: string; // the knob of the slide; none: a button confirms
}

// The words of each dialog: what the API does besides the step - the
// sessions it ends, what it e-mails. Suspending and turning two-step sign-in
// off lock the person out at once, so they are confirmed on the slide.
export const ACCOUNT_DIALOG_TEXTS: Record<
  AdminAccountDialog,
  AccountDialogTexts
> = {
  suspend: {
    title: msg`Zawiesić konto?`,
    description: msg`Wylogujemy tę osobę ze wszystkich urządzeń. Powód wyślemy jej e-mailem.`,
    confirm: msg`Przesuń, aby zawiesić`,
    icon: lockIcon,
  },
  reinstate: {
    title: msg`Przywrócić konto?`,
    confirm: msg`Przywróć`,
  },
  "mfa-reset": {
    title: msg`Wyłączyć logowanie dwuetapowe?`,
    description: msg`Wylogujemy tę osobę ze wszystkich urządzeń i wyślemy jej link do ustawienia hasła.`,
    confirm: msg`Przesuń, aby wyłączyć`,
    icon: resetIcon,
  },
};

// The name of the field of every dialog.
export const REASON_LABEL = msg`Powód`;
