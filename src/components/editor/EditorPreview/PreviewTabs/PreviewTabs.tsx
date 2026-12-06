import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import { EDITOR_TAB_LABELS, EDITOR_TABS } from "@/constants/editor";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";
import type { PreviewTabsProps } from "./PreviewTabs.types";

// The editor's tabs over "Wypróbuj", none of them open: each goes back to
// the editor on that tab. Only on a computer - a phone goes back with
// "Wróć do edycji".
export const PreviewTabs = ({ draftId }: PreviewTabsProps) => {
  const { t, i18n } = useLingui();

  return (
    <nav aria-label={t`Części quizu`} className="hidden gap-1 px-6 md:flex">
      {EDITOR_TABS.map((tab) => (
        <Link
          key={tab}
          to={PATHS.editorDraft(draftId, tab)}
          className={`flex h-12 items-center rounded-t-2xl px-6 text-base leading-4.75 font-bold text-gi-primary/60 hover:text-gi-primary ${FOCUS_CLASS_NAME}`}
        >
          {i18n._(EDITOR_TAB_LABELS[tab])}
        </Link>
      ))}
    </nav>
  );
};
