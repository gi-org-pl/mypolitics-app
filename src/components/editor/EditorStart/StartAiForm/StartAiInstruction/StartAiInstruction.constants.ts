import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { CopyOutcome } from "@/types/common";

// How the last copy of the instruction ended, said under the actions.
export const INSTRUCTION_COPY_STATUS: Record<CopyOutcome, MessageDescriptor> = {
  [CopyOutcome.Copied]: msg`Skopiowano. Wklej polecenie w nowym czacie.`,
  [CopyOutcome.Failed]: msg`Przeglądarka nie pozwoliła skopiować. Pobierz polecenie jako skill i dołącz plik w czacie.`,
};

export const INSTRUCTION_COPY_STATUS_CLASS_NAME: Record<CopyOutcome, string> = {
  [CopyOutcome.Copied]: "text-sm leading-5 text-gi-primary/70",
  [CopyOutcome.Failed]: "text-sm leading-5 text-gi-red",
};
