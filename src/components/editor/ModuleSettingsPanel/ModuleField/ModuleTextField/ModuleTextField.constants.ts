import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

// The label of each text a module's settings edit, and what the empty field
// shows.
export const MODULE_TEXT_FIELDS: Record<
  "label.link" | "label.empty" | "description",
  { label: MessageDescriptor; placeholder: MessageDescriptor }
> = {
  "label.link": {
    label: msg`Tekst przycisku`,
    placeholder: msg`Strona internetowa`,
  },
  "label.empty": {
    label: msg`Tekst, gdy pusto`,
    placeholder: msg`Brak wyników`,
  },
  description: {
    label: msg`Opis dla uczestnika`,
    placeholder: msg`Jak liczymy ten wynik i co oznacza.`,
  },
};
