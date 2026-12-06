import { useLingui } from "@lingui/react/macro";
import { AuthNotice } from "@/components/account/AuthNotice/AuthNotice";
import type { SignInPanelErrorProps } from "./SignInPanelError.types";
import { useSignInErrorText } from "./utils/useSignInErrorText";

// Why the last sign-in did not work, in the red box above the buttons. The
// buttons under it stay available for the next try. An address that is not
// confirmed yet gets "Wyślij link ponownie" in the box.
export const SignInPanelError = ({
  error,
  isResending = false,
  onResend,
}: SignInPanelErrorProps) => {
  const { t } = useLingui();
  const [title, text] = useSignInErrorText(error);

  return (
    <AuthNotice
      title={title}
      text={text}
      action={
        error.kind === "email-not-verified" && onResend
          ? {
              label: t`Wyślij link ponownie`,
              isBusy: isResending,
              onPress: onResend,
            }
          : undefined
      }
    />
  );
};
