import type { ResultModuleDraft } from "@/types/quiz-draft";

import type { MODULE_CHOICE_FIELDS } from "../../ModuleSettingsPanel.constants";

export interface ModuleChoiceFieldProps {
  choiceKey: keyof typeof MODULE_CHOICE_FIELDS;
  module: Pick<ResultModuleDraft, "values">;
  onChange: (value: string) => void;
}
