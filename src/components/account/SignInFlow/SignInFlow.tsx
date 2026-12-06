import { SignInPanel } from "@/components/account/SignInPanel/SignInPanel";
import { PATHS } from "@/constants/paths";

import type { SignInFlowProps } from "./SignInFlow.types";
import { useSignInFlow } from "./utils/useSignInFlow";

// The sign-in card and what its buttons do. The sign-in page and the auth
// dialog both show it, so a change to the flow is a change to both.
export const SignInFlow = ({
  heading,
  description,
  headingLevel,
  cardLayout,
  headingId,
  descriptionId,
  onClose,
  onBusyChange,
}: SignInFlowProps) => {
  const flow = useSignInFlow({ onBusyChange });

  return (
    <SignInPanel
      heading={heading}
      description={description}
      view={{ kind: "choose", waitingFor: flow.state.waitingFor }}
      termsHref={PATHS.terms}
      privacyHref={PATHS.privacy}
      headingLevel={headingLevel}
      cardLayout={cardLayout}
      headingId={headingId}
      descriptionId={descriptionId}
      onClose={onClose}
      onProviderSelect={flow.chooseProvider}
    />
  );
};
