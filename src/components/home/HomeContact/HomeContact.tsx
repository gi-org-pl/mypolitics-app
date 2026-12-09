import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { HomeContactProps } from "./HomeContact.types";

// The last block of the home page, above the footer (and of the pages of
// the educational section, with a question of their own): one question in a light
// outlined box and "Napisz do nas", which opens the contact section of the
// foundation's site in a new tab. The question beside the button from the
// tablet up, above it on a phone, where the button takes the whole width.
export const HomeContact = ({ heading }: HomeContactProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const label = t`Napisz do nas`;

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-3.5 rounded-3xl border border-gi-primary/12 px-4 py-5 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8 md:py-6"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-lg leading-[25px] font-bold wrap-break-word text-gi-primary md:text-xl md:leading-7"
      >
        {heading ?? <Trans>Masz pytanie albo pomysł na współpracę?</Trans>}
      </h2>
      <Button
        asChild
        type="outlined"
        variant="primary"
        className={`h-13 w-full shrink-0 gap-2 px-6 text-base leading-none font-bold md:w-auto ${FOCUS_CLASS_NAME}`}
      >
        <a
          href={PATHS.generacjaInnowacjaContact}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t`${label} (otwiera się w nowej karcie)`}
        >
          {label}
          <span
            aria-hidden="true"
            className={`${LINK_ICON_MASK_CLASS_NAME} h-1.75 w-3 -rotate-90 mask-contain`}
            style={getIconMaskStyle(chevronDownIcon)}
          />
        </a>
      </Button>
    </section>
  );
};
