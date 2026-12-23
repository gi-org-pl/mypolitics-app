import { useMemo, useState } from "react";

import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import type { ResultModuleType } from "@/types/results";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { useRemovalFocus } from "@/utils/dom/useRemovalFocus";
import { findEditorPlace } from "@/utils/editor/findEditorPlace";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { findModuleValue } from "@/utils/quiz-draft/keys/findModuleValue";
import { withModuleText } from "@/utils/quiz-draft/keys/withModuleText";
import { addListItem } from "@/utils/quiz-draft/operations/addListItem";
import { removeModuleValue } from "@/utils/quiz-draft/operations/removeModuleValue";
import { setListOrder } from "@/utils/quiz-draft/operations/setListOrder";
import { setModuleValue } from "@/utils/quiz-draft/operations/setModuleValue";
import { toAppSurvey } from "@/utils/quiz-draft/to-app/toAppSurvey";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";

import { toNewModule } from "./toNewModule";

// What the whole tab shares: the draft as the result screen reads it, in
// the language the editor edits; what "Do uzupełnienia" says about its
// modules; the module whose settings are open (none: the add panel), the
// phone's add sheet and the axis drawer; and what the canvas and the add
// panel change in the draft. A module added is opened at once; a module
// that is deleted closes its settings and leaves the focus to the module
// beside it, the last one to the tab.
export const useResultsTab = () => {
  const { draft, apply } = useEditorDraft();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const lang = draft.languages.default;
  const [selectedId, setSelectedId] = useState<string>();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const survey = useMemo(() => toAppSurvey(draft, lang), [draft, lang]);
  const issues = useMemo(
    () => validateQuizDraft(draft).filter(({ tab }) => tab === "results"),
    [draft],
  );
  const selected = draft.resultModules.find(({ id }) => id === selectedId);
  const removal = useRemovalFocus(
    draft.resultModules.map(({ id }) => id),
    findEditorPlace,
  );

  return {
    survey,
    issues,
    isPhone,
    isReadOnly: draft.status !== "draft",
    hasHeader: draft.resultModules.some(({ type }) => type === "header"),
    selected,
    isAddOpen,
    isDrawerOpen: isDrawerOpen && selected !== undefined,
    select: (id: string) => {
      setSelectedId(id);
      setIsAddOpen(false);
    },
    closeSettings: () => {
      setSelectedId(undefined);
      setIsDrawerOpen(false);
    },
    expectRemoval: () => {
      if (selected) removal.expect(selected.id);
    },
    openAdd: () => {
      setSelectedId(undefined);
      setIsAddOpen(true);
    },
    closeAdd: () => setIsAddOpen(false),
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    add: (type: ResultModuleType) => {
      const module = toNewModule(type);

      apply((each) => addListItem(each, "resultModules", module));
      setSelectedId(module.id);
      setIsAddOpen(false);
    },
    reorder: (ids: string[]) =>
      apply((each) => setListOrder(each, "resultModules", ids)),
    rename: (moduleId: string, title: string) =>
      apply((each) => {
        const module = each.resultModules.find(({ id }) => id === moduleId);
        const value = withModuleText(
          module && findModuleValue(module, "title"),
          lang,
          title,
        );

        return value
          ? setModuleValue(each, moduleId, "title", value)
          : removeModuleValue(each, moduleId, "title");
      }),
  };
};
