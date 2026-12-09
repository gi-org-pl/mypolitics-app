import { useLingui } from "@lingui/react/macro";

import externalLinkIcon from "@/assets/icons/external-link.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { toNumericDate } from "@/utils/date/toNumericDate";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { HomePressCardProps } from "./HomePressCard.types";

// A publication about myPolitics as one link to it, opened in a new tab: the
// outlet's logo (when it has an official file), the date and the "opens in a
// new tab" mark on top, the headline in at most three lines and the outlet
// under it (with "wideo" for a video). The link is named by what it shows -
// the date, the full headline and the outlet - and that it opens a new tab,
// so its name holds its visible text (WCAG 2.5.3). It fills its grid cell,
// so cards in a row are as tall as each other.
export const HomePressCard = ({ entry }: HomePressCardProps) => {
  const { t, i18n } = useLingui();
  const { outlet, logoUrl, headline, date, url, kind } = entry;
  const source = kind === "video" ? t`${outlet} · wideo` : outlet;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex size-full flex-col gap-2.5 rounded-3xl bg-gi-ash p-4 text-gi-primary transition-shadow duration-200 hover:shadow-[0_12px_24px_-8px_rgb(0_54_66/0.25)] motion-reduce:transition-none md:min-h-43 md:gap-3 md:p-5 ${FOCUS_CLASS_NAME}`}
    >
      <span className="flex h-5 items-center gap-3">
        {logoUrl && (
          <img
            src={logoUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-4.5 w-auto max-w-30 shrink-0 object-contain md:h-5"
          />
        )}
        <time
          dateTime={date}
          className="text-sm leading-4.5 font-medium text-gi-dark-gray"
        >
          {toNumericDate(date, i18n.locale)}
        </time>
        <span
          aria-hidden="true"
          className={`${LINK_ICON_MASK_CLASS_NAME} ml-auto size-4.5 mask-contain`}
          style={getIconMaskStyle(externalLinkIcon)}
        />
      </span>
      <span className="line-clamp-3 font-(family-name:--font-family-poppins) text-base leading-5.5 font-bold wrap-break-word md:text-lg md:leading-[25px]">
        {headline}
      </span>
      <span className="mt-auto text-sm leading-4.5 font-medium text-gi-dark-gray">
        {source}
      </span>
      <span className="sr-only">{t`(otwiera się w nowej karcie)`}</span>
    </a>
  );
};
