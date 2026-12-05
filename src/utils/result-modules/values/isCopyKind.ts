import type { ResultModuleValueDefinition } from "@/types/results";

// Whether a key of this definition is a text the author writes in each
// language - one the API keeps among the copies of a record - rather than a
// setting it keeps in its config.
export const isCopyKind = ({ kind }: ResultModuleValueDefinition): boolean =>
  kind === "localizedText";
