import type { I18n } from "@lingui/core";

import {
  GLOSSARY_ENTRIES,
  RESULT_MODULE_GLOSSARY_ENTRY,
} from "@/constants/glossary";
import type { GlossaryEntry } from "@/types/glossary";
import type { ResultModuleType } from "@/types/results";
import { findGlossaryEntry } from "@/utils/glossary/findGlossaryEntry";

// The name of a module type as the glossary has it: "Ranking", "Kompas". A
// type the glossary does not explain keeps its type as its name.
export const getModuleTypeName = (
  type: ResultModuleType,
  i18n: I18n,
  entries: readonly GlossaryEntry[] = GLOSSARY_ENTRIES,
): string => {
  const entry = findGlossaryEntry(RESULT_MODULE_GLOSSARY_ENTRY[type], entries);

  return entry ? i18n._(entry.term) : type;
};
