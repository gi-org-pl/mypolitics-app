import { AccountSetupForm } from "@/components/account/AccountSetupForm/AccountSetupForm";
import { SignInPanel } from "@/components/account/SignInPanel/SignInPanel";
import { PATHS } from "@/constants/paths";

import type { SignInFlowProps } from "./SignInFlow.types";
import { useSignInFlow } from "./utils/useSignInFlow";

// The sign-in card, the step of a first sign-in, and what their buttons do.
// The sign-in page and the auth dialog both show it, so a change to the
// flow is a change to both.
export const SignInFlow = ({
  heading,
  description,
  returnTo,
  error,
  isSetupAsked,
  headingLevel,
  cardLayout,
  headingId,
  descriptionId,
  onClose,
  onBusyChange,
}: SignInFlowProps) => {
  const flow = useSignInFlow({ returnTo, isSetupAsked, onBusyChange });
  const { state } = flow;
  const cardProps = {
    headingLevel,
    cardLayout,
    headingId,
    descriptionId,
    onClose,
  };

  if (state.step === "setup") {
    return (
      <AccountSetupForm
        {...cardProps}
        provider="google"
        isWaiting={state.isWaiting}
        termsHref={PATHS.terms}
        privacyHref={PATHS.privacy}
        onSubmit={flow.completeSetup}
        onCancel={flow.cancelSetup}
      />
    );
  }

  const { waitingFor } = state;

  return (
    <SignInPanel
      heading={heading}
      description={description}
      view={{
        kind: "choose",
        waitingFor,
        error: waitingFor ? undefined : error,
      }}
      termsHref={PATHS.terms}
      privacyHref={PATHS.privacy}
      {...cardProps}
      onProviderSelect={flow.chooseProvider}
    />
  );
};
