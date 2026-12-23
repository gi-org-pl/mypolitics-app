import { useLingui } from "@lingui/react/macro";
import closeIcon from "@/assets/icons/close.svg";
import pencilIcon from "@/assets/icons/pencil.svg";
import personIcon from "@/assets/icons/person-glyph.svg";
import tickIcon from "@/assets/icons/tick.svg";
import { AccountIconButton } from "@/components/account/AccountIconButton/AccountIconButton";
import { AccountRow } from "@/components/account/AccountRow/AccountRow";
import { AuthTextField } from "@/components/account/AuthTextField/AuthTextField";
import { ACCOUNT_NAME_MAX_LENGTH } from "@/constants/auth";

import type { AccountNameRowProps } from "./AccountNameRow.types";
import { useNameEdit } from "./utils/useNameEdit";

// "Imię w wiadomościach": the name the API uses only in its e-mails to the
// person, edited in place - the field with a tick and a cross under the
// row instead of the pencil.
export const AccountNameRow = ({ name }: AccountNameRowProps) => {
  const { t } = useLingui();
  const edit = useNameEdit(name);
  const label = t`Imię w wiadomościach`;

  return (
    <AccountRow
      icon={personIcon}
      label={label}
      value={edit.isEditing ? undefined : name}
      action={
        edit.isEditing ? undefined : (
          <AccountIconButton
            label={t`Zmień imię`}
            icon={pencilIcon}
            buttonRef={edit.pencilRef}
            onPress={edit.start}
          />
        )
      }
    >
      {edit.isEditing && (
        <form
          noValidate
          className="flex items-start gap-2"
          onSubmit={(event) => void edit.submit(event)}
          onKeyDown={(event) => {
            if (event.key === "Escape") edit.cancel();
          }}
        >
          <div className="min-w-0 flex-1">
            <AuthTextField
              label={label}
              value={edit.value}
              error={edit.error}
              autoComplete="given-name"
              maxLength={ACCOUNT_NAME_MAX_LENGTH * 2}
              autoFocus
              inputRef={edit.fieldRef}
              onValueChange={edit.change}
            />
          </div>
          <div className="mt-7.5 flex shrink-0 gap-2">
            <AccountIconButton
              label={t`Zapisz`}
              icon={tickIcon}
              iconSize={22}
              htmlType="submit"
              isBusy={edit.isSaving}
            />
            <AccountIconButton
              label={t`Anuluj`}
              icon={closeIcon}
              iconSize={14}
              isQuiet
              onPress={edit.cancel}
            />
          </div>
        </form>
      )}
    </AccountRow>
  );
};
