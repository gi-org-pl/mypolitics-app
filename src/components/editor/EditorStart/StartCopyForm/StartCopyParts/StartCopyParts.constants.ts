import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { DraftCopyPart } from "@/types/quiz-draft";

export const COPY_PART_NAMES: Record<DraftCopyPart, MessageDescriptor> = {
  questions: msg`Pytania`,
  categories: msg`Kategorie z wagami`,
  orientations: msg`Orientacje z typami`,
  axes: msg`Osie`,
  resultModules: msg`Moduły wyników`,
  description: msg`Opis, baner i logo`,
};
