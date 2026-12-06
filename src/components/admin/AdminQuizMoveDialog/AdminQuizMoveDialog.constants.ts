import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { AdminQuizMove } from "@/types/admin";

export interface MoveDialogTexts {
  title: MessageDescriptor;
  description: MessageDescriptor;
  label: MessageDescriptor;
  confirm: MessageDescriptor; // the button, or the words on the slide
}

// The words of each dialog. No e-mail is promised: the API tells the author
// nothing, the note shows in the editor.
export const MOVE_DIALOG_TEXTS: Record<AdminQuizMove, MoveDialogTexts> = {
  approve: {
    title: msg`Zatwierdzić quiz?`,
    description: msg`Quiz od razu zacznie przyjmować odpowiedzi.`,
    label: msg`Uzasadnienie`,
    confirm: msg`Zatwierdź`,
  },
  "send-back": {
    title: msg`Odesłać do poprawy?`,
    description: msg`Quiz wróci do autora jako szkic. Uwagi zobaczy w edytorze.`,
    label: msg`Uwagi dla autora`,
    confirm: msg`Odeślij`,
  },
  unpublish: {
    title: msg`Wycofać quiz z publikacji?`,
    description: msg`Quiz przestanie przyjmować odpowiedzi i wróci do autora jako szkic.`,
    label: msg`Uwagi dla autora`,
    confirm: msg`Przesuń, aby wycofać`,
  },
};

// The reason an approval starts with; the admin can change it.
export const APPROVE_REASON = msg`Zgodny z zasadami myPolitics.`;
