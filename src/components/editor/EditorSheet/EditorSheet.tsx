import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";

import type { EditorSheetProps } from "./EditorSheet.types";
import { EditorTabs } from "./EditorTabs/EditorTabs";

// The tabs of a quiz and the sheet of the open one under them, on the same
// card whether the quiz is edited or only read.
export const EditorSheet = ({
  tab,
  counts,
  onChange,
  children,
}: EditorSheetProps) => {
  const panel = getTabPanelIdentity(tab);

  return (
    <>
      <EditorTabs tab={tab} counts={counts} onChange={onChange} />
      <div
        role="tabpanel"
        id={panel.id}
        aria-labelledby={panel.labelledBy}
        className="flex flex-col gap-4 bg-gi-ash px-4 pt-4 pb-32 md:rounded-b-3xl md:p-6"
      >
        {children}
      </div>
    </>
  );
};
