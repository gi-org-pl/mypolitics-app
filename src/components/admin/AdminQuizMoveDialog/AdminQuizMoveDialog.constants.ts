import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import eyeOffIcon from "@/assets/icons/eye-off.svg";
import xStrongIcon from "@/assets/icons/x-strong.svg";
import type { AdminQuizMove } from "@/types/admin";

export interface MoveDialogTexts {
  title: MessageDescriptor;
  description: MessageDescriptor;
  label: MessageDescriptor;
  confirm: MessageDescriptor; // the button, or the words on the slide
}

// The words of each dialog. No e-mail is promised: the API tells the author
// nothing, the reason shows in the editor and in "Moje quizy".
export const MOVE_DIALOG_TEXTS: Record<AdminQuizMove, MoveDialogTexts> = {
  approve: {
    title: msg`Opublikować quiz?`,
    description: msg`Quiz od razu zacznie przyjmować odpowiedzi.`,
    label: msg`Uzasadnienie`,
    confirm: msg`Opublikuj`,
  },
  "send-back": {
    title: msg`Odesłać do poprawy?`,
    description: msg`Quiz wróci do autora do poprawy. Uwagi zobaczy w edytorze.`,
    label: msg`Uwagi dla autora`,
    confirm: msg`Odeślij`,
  },
  reject: {
    title: msg`Odrzucić quiz?`,
    description: msg`Tego nie da się cofnąć: quiz nie wróci już do sprawdzenia. Autor zobaczy powód.`,
    label: msg`Powód dla autora`,
    confirm: msg`Przesuń, aby odrzucić`,
  },
  remove: {
    title: msg`Usunąć quiz z publikacji?`,
    description: msg`Tego nie da się cofnąć: quiz od razu przestanie przyjmować odpowiedzi. Autor zobaczy powód.`,
    label: msg`Powód dla autora`,
    confirm: msg`Przesuń, aby usunąć`,
  },
};

// The final moves: confirmed on the slide, with the icon of each.
export const FINAL_MOVE_ICONS: Partial<Record<AdminQuizMove, string>> = {
  reject: xStrongIcon,
  remove: eyeOffIcon,
};

// The reason a publication starts with; the reviewer can change it.
export const APPROVE_REASON = msg`Zgodny z zasadami myPolitics.`;
