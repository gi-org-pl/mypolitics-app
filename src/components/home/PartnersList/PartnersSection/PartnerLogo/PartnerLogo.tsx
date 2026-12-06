import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { PartnerLogoProps } from "./PartnerLogo.types";

// The logo of one organisation, centred in its tile of the wall: grey at
// rest and in colour while the tile is hovered or holds the focus. With a
// page about us the whole tile is a link to it, opened in a new tab. The
// image loads when the wall comes near.
export const PartnerLogo = ({ partner }: PartnerLogoProps) => {
  const { t } = useLingui();
  const { title: label, logoUrl, www, isSquare } = partner;
  const logo = (
    <img
      src={logoUrl}
      alt={label}
      title={label}
      loading="lazy"
      decoding="async"
      className={`w-auto max-w-19 object-contain opacity-70 grayscale transition duration-200 group-focus-within:opacity-100 group-focus-within:grayscale-0 group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transition-none md:max-w-30 ${
        isSquare ? "h-9 md:h-11" : "h-5.5 md:h-7"
      }`}
    />
  );

  return www ? (
    <a
      href={www}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t`${label} (otwiera się w nowej karcie)`}
      className={`flex size-full items-center justify-center px-2 ${FOCUS_CLASS_NAME}`}
    >
      {logo}
    </a>
  ) : (
    <span className="flex size-full items-center justify-center px-2">
      {logo}
    </span>
  );
};
