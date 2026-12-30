import type { ReactNode } from "react";

import type { EditorTabsProps } from "./EditorTabs/EditorTabs.types";

export interface EditorSheetProps extends EditorTabsProps {
  children: ReactNode; // the content of the open tab
}
