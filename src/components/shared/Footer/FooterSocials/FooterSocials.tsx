import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { SOCIAL_LINKS } from "./FooterSocials.constants";

// Seven buttons of 44 px need 308 px: they stand in one row from 360 px, also
// beside a scrollbar, and in rows of four and three in a narrower window.
export const FooterSocials = () => {
  const { i18n } = useLingui();

  return (
    <div className="flex max-w-53.5 flex-wrap gap-2 min-[360px]:max-w-96 min-[360px]:flex-nowrap min-[360px]:justify-between min-[360px]:max-md:gap-0 md:gap-3 lg:gap-2">
      {SOCIAL_LINKS.map((social) => (
        <Button
          key={social.platform}
          asChild
          isIconButton
          type="ghost"
          variant="primary"
          size="regular"
          className={`max-md:size-11 ${FOCUS_CLASS_NAME}`}
        >
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={i18n._(social.ariaLabel)}
          >
            <span
              className={`${LINK_ICON_MASK_CLASS_NAME} h-4 w-4.5 mask-auto`}
              style={getIconMaskStyle(social.icon)}
            />
          </a>
        </Button>
      ))}
    </div>
  );
};
