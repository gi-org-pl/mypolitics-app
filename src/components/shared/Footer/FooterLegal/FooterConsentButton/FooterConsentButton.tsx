import { useLingui } from "@lingui/react/macro";
import { useContext } from "react";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FOOTER_LINK_CLASS_NAME } from "@/constants/layout";
import { ConsentContext } from "@/utils/consent/consentContext";

// The way back to the cookie settings, at any time, among the links of the
// footer and in their style. Without cookie consent around the footer - a
// story, a test of the footer alone - it is left out.
export const FooterConsentButton = () => {
  const { t } = useLingui();
  const consent = useContext(ConsentContext);

  if (!consent) return null;

  return (
    <button
      type="button"
      className={`cursor-pointer ${FOOTER_LINK_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      onClick={consent.openSettings}
    >
      {t`Ustawienia cookies`}
    </button>
  );
};
