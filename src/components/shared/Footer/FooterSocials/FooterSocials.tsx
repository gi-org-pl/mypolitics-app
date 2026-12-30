import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { SOCIAL_LINKS } from "./FooterSocials.constants";

// The icons stand in the middle of their buttons, so the row reaches 11 px past
// its place on both sides: the outer icons end where the text above and below
// them does. The seven buttons fit in one row down to 320 px.
export const FooterSocials = () => {
  const { i18n } = useLingui();

  return (
    <div className="-mx-2.75 flex justify-between md:gap-3 lg:gap-2">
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
