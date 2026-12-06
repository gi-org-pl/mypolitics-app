import { useLingui } from "@lingui/react/macro";
import { useState } from "react";
import eyeIcon from "@/assets/icons/eye.svg";
import eyeOffIcon from "@/assets/icons/eye-off.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { AuthTextField } from "../AuthTextField/AuthTextField";
import type { PasswordFieldProps } from "./PasswordField.types";

// A password field with the eye at its end: hidden at first, the eye shows
// the password and hides it again. The crossed eye stands for a hidden
// password, as the frames draw it.
export const PasswordField = ({
  isNew = false,
  ...fieldProps
}: PasswordFieldProps) => {
  const { t } = useLingui();
  const [isShown, setIsShown] = useState(false);

  return (
    <AuthTextField
      {...fieldProps}
      type={isShown ? "text" : "password"}
      autoComplete={isNew ? "new-password" : "current-password"}
      autoCapitalize="none"
      spellCheck={false}
      rightSlot={
        <button
          type="button"
          aria-label={isShown ? t`Ukryj hasło` : t`Pokaż hasło`}
          disabled={fieldProps.disabled}
          className={`flex size-8 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash disabled:opacity-40 ${FOCUS_CLASS_NAME}`}
          onClick={() => setIsShown((current) => !current)}
        >
          <span
            aria-hidden
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-5 mask-contain`}
            style={getIconMaskStyle(isShown ? eyeIcon : eyeOffIcon)}
          />
        </button>
      }
    />
  );
};
