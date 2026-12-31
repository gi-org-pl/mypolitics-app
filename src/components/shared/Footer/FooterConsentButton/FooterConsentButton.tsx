import { useLingui } from "@lingui/react/macro";
import { useContext } from "react";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FOOTER_ITEM_CLASS_NAME } from "@/constants/layout";
import { ConsentContext } from "@/utils/consent/consentContext";

// The way back to the cookie settings, at any time, among the items of the
// footer and in their style. The heading of its column says that these are
// settings; the accessible name says it too, for a person who comes to the
// button without the heading. Without cookie consent around the footer - a
// story, a test of the footer alone - it is left out.
export const FooterConsentButton = () => {
  const { t } = useLingui();
  const consent = useContext(ConsentContext);

  if (!consent) return null;

  return (
    <button
      type="button"
      aria-label={t`Ustawienia cookies`}
      className={`cursor-pointer text-left ${FOOTER_ITEM_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
      onClick={consent.openSettings}
    >
      {t`Cookies`}
    </button>
  );
};
