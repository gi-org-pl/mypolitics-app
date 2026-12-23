import { OrientationForm } from "@/components/editor/OrientationForm/OrientationForm";

import type { EditorOrientationFormProps } from "./EditorOrientationForm.types";
import { useEditorOrientationForm } from "./utils/useEditorOrientationForm";

// The orientation form wired to the open draft: "+ Nowa" and the empty
// pool's button open it for a new orientation, a pill of the pool for that
// orientation. What it sends goes into the draft, and the draft saves itself.
export const EditorOrientationForm = ({
  orientationId,
  isPhone,
  onDelete,
  onClose,
}: EditorOrientationFormProps) => {
  const form = useEditorOrientationForm(orientationId, onClose, onDelete);

  return (
    <OrientationForm
      isOpen
      isNew={form.isNew}
      initialValues={form.initialValues}
      hasGenderedForms={form.hasGenderedForms}
      takenNames={form.takenNames}
      usedSymbols={form.usedSymbols}
      usedIcons={form.usedIcons}
      usedParties={form.usedParties}
      uses={form.uses}
      isPhone={isPhone}
      onSubmit={form.onSubmit}
      onDelete={form.onDelete}
      onClose={onClose}
    />
  );
};
