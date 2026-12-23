import { Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId, useRef, useState } from "react";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { SlideConfirmModal } from "@/components/shared/SlideConfirmModal/SlideConfirmModal";
import { useStableCallback } from "@/utils/function/useStableCallback";
import { OrientationDeleteDescription } from "./OrientationDeleteDescription/OrientationDeleteDescription";
import {
  ORIENTATION_FORM_CLASS_NAME,
  ORIENTATION_FORM_TITLE_CLASS_NAME,
} from "./OrientationForm.constants";
import type { OrientationFormProps } from "./OrientationForm.types";
import { OrientationFormActions } from "./OrientationFormActions/OrientationFormActions";
import { OrientationFormFields } from "./OrientationFormFields/OrientationFormFields";
import { isNameTaken } from "./utils/isNameTaken";
import { useOrientationForm } from "./utils/useOrientationForm";

// Creating or editing an orientation, in one form: "Nowa orientacja" adds
// one with "Dodaj orientację", "Edytuj orientację" changes one on "Zapisz".
// The fields are on the left, the avatar on the right (after "Kolor" on a
// phone).
// The head and the footer stay in place while the fields scroll; on a phone
// the form fills the screen. The name takes the focus. Nothing changes in the quiz until it is sent;
// the cross, "Anuluj" and Escape leave it as it was. "Usuń" asks first, in
// the shared confirmation that says where the orientation is used; while it
// asks, the form steps aside and comes back as it was if the author cancels.
export const OrientationForm = ({
  isOpen,
  initialValues,
  isNew = false,
  hasGenderedForms = false,
  takenNames = [],
  usedSymbols,
  usedIcons,
  usedParties,
  uses = { questions: 0, answers: 0, axes: [], modules: [] },
  isPhone = false,
  onSubmit,
  onDelete,
  onClose,
}: OrientationFormProps) => {
  const { t } = useLingui();
  const close = useStableCallback(onClose);
  const idPrefix = useId();
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const form = useOrientationForm(
    initialValues,
    {
      name: `${idPrefix}-name`,
      website: `${idPrefix}-website`,
      party: `${idPrefix}-party`,
    },
    onSubmit,
  );
  const name = initialValues.name;
  const nameRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <DialogPortal>
        <Modal
          isOpen={isOpen && !isConfirmingDelete}
          onClose={close}
          closeLabel={t`Zamknij`}
          initialFocusRef={nameRef}
          className={ORIENTATION_FORM_CLASS_NAME}
          title={
            <span className={ORIENTATION_FORM_TITLE_CLASS_NAME}>
              {isNew ? t`Nowa orientacja` : t`Edytuj orientację`}
            </span>
          }
          actions={
            <OrientationFormActions
              isNew={isNew}
              onDelete={
                onDelete ? () => setIsConfirmingDelete(true) : undefined
              }
              onCancel={onClose}
              onSubmit={form.submit}
            />
          }
        >
          <div className="px-6 py-4 max-md:px-4">
            <OrientationFormFields
              idPrefix={idPrefix}
              nameRef={nameRef}
              values={form.values}
              isNameMissing={form.isNameMissing}
              isNameTaken={isNameTaken(form.values.name, takenNames)}
              isReplacingForms={hasGenderedForms && form.isRenamed}
              isWebsiteInvalid={form.isWebsiteInvalid}
              usedSymbols={usedSymbols}
              usedIcons={usedIcons}
              usedParties={usedParties}
              isPartyMissing={form.isPartyMissing}
              isPhone={isPhone}
              onChange={form.set}
            />
          </div>
        </Modal>
      </DialogPortal>
      {onDelete && (
        <SlideConfirmModal
          isOpen={isOpen && isConfirmingDelete}
          title={t`Usunąć orientację „${name}”?`}
          description={<OrientationDeleteDescription uses={uses} />}
          onConfirm={() => {
            setIsConfirmingDelete(false);
            onDelete();
          }}
          onCancel={() => setIsConfirmingDelete(false)}
        />
      )}
    </>
  );
};
