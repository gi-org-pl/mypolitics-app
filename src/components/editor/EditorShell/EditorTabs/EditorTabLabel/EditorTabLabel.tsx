import { useLingui } from "@lingui/react/macro";

import { EditorCount } from "@/components/editor/EditorCount/EditorCount";
import type { EditorTabLabelProps } from "./EditorTabLabel.types";

// A tab's name and, when something is left on it, the neutral count.
export const EditorTabLabel = ({ label, count }: EditorTabLabelProps) => {
  const { t } = useLingui();

  return (
    <span className="flex items-center gap-2">
      {label}{" "}
      {count > 0 && (
        <EditorCount count={count} description={t`${count} do uzupełnienia`} />
      )}
    </span>
  );
};
