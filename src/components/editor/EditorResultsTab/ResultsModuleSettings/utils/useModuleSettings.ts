import { useLingui } from "@lingui/react/macro";
import { useMemo } from "react";

import type { ResultModuleDraftValue } from "@/types/quiz-draft";
import { toOrientationGroups } from "@/utils/editor/toOrientationGroups";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { removeListItem } from "@/utils/quiz-draft/operations/removeListItem";
import { removeModuleValue } from "@/utils/quiz-draft/operations/removeModuleValue";
import { setModuleReferences } from "@/utils/quiz-draft/operations/setModuleReferences";
import { setModuleValue } from "@/utils/quiz-draft/operations/setModuleValue";

import { toSettingsAxes } from "./toSettingsAxes";

// What the settings of one module read from the draft - the language the
// editor edits, the quiz's orientations by kind and its axes - and what
// each of their controls changes in it.
export const useModuleSettings = (moduleId: string) => {
  const { i18n } = useLingui();
  const { draft, apply } = useEditorDraft();
  const orientationGroups = useMemo(
    () => toOrientationGroups(draft, i18n),
    [draft, i18n],
  );
  const axes = useMemo(() => toSettingsAxes(draft), [draft]);

  return {
    lang: draft.languages.default,
    orientationGroups,
    axes,
    setValue: (key: string, value: ResultModuleDraftValue) =>
      apply((each) => setModuleValue(each, moduleId, key, value)),
    removeValue: (key: string) =>
      apply((each) => removeModuleValue(each, moduleId, key)),
    setOrientations: (ids: string[]) =>
      apply((each) =>
        setModuleReferences(each, moduleId, "orientationIds", ids),
      ),
    setAxes: (ids: string[]) =>
      apply((each) => setModuleReferences(each, moduleId, "axisIds", ids)),
    remove: () =>
      apply((each) => removeListItem(each, "resultModules", moduleId)),
  };
};
