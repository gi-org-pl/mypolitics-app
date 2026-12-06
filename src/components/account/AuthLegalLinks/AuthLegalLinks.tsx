import { useLingui } from "@lingui/react/macro";
import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import type { AuthLegalLinksProps } from "./AuthLegalLinks.types";

// The terms and the privacy policy at the foot of an account card, side by
// side with a hairline between them. They open in a new tab, so what was
// typed into the card stays.
export const AuthLegalLinks = ({
  termsHref,
  privacyHref,
}: AuthLegalLinksProps) => {
  const { t } = useLingui();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-sm leading-4">
      <a
        href={termsHref}
        target="_blank"
        rel="noopener noreferrer"
        className={TEXT_LINK_CLASS_NAME}
      >
        {t`Regulamin`}
      </a>
      <span aria-hidden className="h-3 w-px bg-gi-primary/25" />
      <a
        href={privacyHref}
        target="_blank"
        rel="noopener noreferrer"
        className={TEXT_LINK_CLASS_NAME}
      >
        {t`Polityka prywatności`}
      </a>
    </div>
  );
};
