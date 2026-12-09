import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { StartMode } from "../../EditorStart.types";

export const START_MODE_TEXTS: Record<
  StartMode,
  { name: MessageDescriptor; line: MessageDescriptor }
> = {
  blank: {
    name: msg`Samodzielnie`,
    line: msg`Zaczynasz od pustego quizu i dodajesz wszystko sam.`,
  },
  copy: {
    name: msg`Z innego quizu`,
    line: msg`Skopiuj wybrane części swojego quizu albo przykładowego quizu.`,
  },
  file: {
    name: msg`Z pliku`,
    line: msg`Wczytaj szkic zapisany w pliku albo wklej jego treść.`,
  },
};
