import { AccountSetupForm } from "@/components/account/AccountSetupForm/AccountSetupForm";
import { MfaCodeForm } from "@/components/account/MfaCodeForm/MfaCodeForm";
import { SignInPanel } from "@/components/account/SignInPanel/SignInPanel";
import { PATHS } from "@/constants/paths";
import type { SignInFlowProps } from "./SignInFlow.types";
import { SignInFlowSignUp } from "./SignInFlowSignUp/SignInFlowSignUp";
import { usePasswordSignIn } from "./utils/usePasswordSignIn";
import { useSignInFlow } from "./utils/useSignInFlow";

// The sign-in card (or the registration card), the step of a first Google
// sign-in, the code step of a password sign-in, and what their buttons do. The sign-in page and the auth
// dialog both show it, so a change to the flow is a change to both.
export const SignInFlow = ({
  heading,
  description,
  returnTo,
  mode = "sign-in",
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
  const password = usePasswordSignIn();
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

  const next = returnTo === PATHS.home ? undefined : returnTo;

  if (mode === "sign-up") {
    return (
      <SignInFlowSignUp
        heading={heading}
        description={description}
        signInHref={PATHS.signIn(next)}
        waitingFor={state.waitingFor}
        headingLevel={headingLevel}
        onProviderSelect={flow.chooseProvider}
      />
    );
  }

  if (password.state.step === "mfa") {
    return (
      <MfaCodeForm
        {...cardProps}
        method={password.state.method}
        isSubmitting={password.state.isSubmitting}
        error={password.state.error}
        onSubmit={password.submitCode}
        onMethodChange={password.switchMethod}
        onBack={password.backToForm}
      />
    );
  }

  const { waitingFor } = state;
  const form = password.state;
  // The error of the page (a Google sign-in that came back) stands until the
  // next press; after a password sign-in the card says how that one ended.
  const shownError = form.hasTried ? form.error : error;

  return (
    <SignInPanel
      heading={heading}
      description={description}
      view={{
        kind: "choose",
        waitingFor,
        isSigningIn: form.isSubmitting,
        error: waitingFor ? undefined : shownError,
        emailIssue: form.emailIssue,
        isResending: form.isResending,
        sentTo: waitingFor ? undefined : form.sentTo,
      }}
      termsHref={PATHS.terms}
      privacyHref={PATHS.privacy}
      signUpHref={PATHS.signUp(next)}
      passwordResetHref={PATHS.passwordReset}
      {...cardProps}
      onProviderSelect={flow.chooseProvider}
      onPasswordSubmit={password.signIn}
      onResend={password.resendLink}
      onLeave={onClose}
    />
  );
};
