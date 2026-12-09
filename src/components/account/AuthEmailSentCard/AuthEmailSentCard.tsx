import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { AuthCard } from "@/components/account/AuthCard/AuthCard";
import { AuthNotice } from "@/components/account/AuthNotice/AuthNotice";
import { AuthSwitchLink } from "@/components/account/AuthSwitchLink/AuthSwitchLink";
import { TALL_OUTLINED_BUTTON_CLASS_NAME } from "@/constants/button";
import type { AuthEmailSentCardProps } from "./AuthEmailSentCard.types";

// "Sprawdź e-mail": a link went to the address. The card says where, offers
// to send it again - the outlined pill of the full width - and leads back to
// the sign-in. What the last "send again" ended in stands above them.
export const AuthEmailSentCard = ({
  description,
  resendLabel,
  notice,
  isResending,
  signInHref,
  headingLevel,
  children,
  onResend,
}: AuthEmailSentCardProps) => {
  const { t } = useLingui();

  return (
    <AuthCard
      heading={t`Sprawdź e-mail`}
      description={description}
      headingLevel={headingLevel}
    >
      {notice && <AuthNotice {...notice} />}
      <div className="flex flex-col items-stretch gap-1">
        <Button
          type="outlined"
          variant="primary"
          isLoading={isResending}
          className={`w-full ${TALL_OUTLINED_BUTTON_CLASS_NAME}`}
          onClick={onResend}
        >
          {resendLabel}
        </Button>
        <AuthSwitchLink label={t`Wróć do logowania`} to={signInHref} />
      </div>
      {children}
    </AuthCard>
  );
};
