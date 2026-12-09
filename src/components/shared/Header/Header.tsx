import { Button } from "@gi-org-pl/athena";
import { t } from "@lingui/core/macro";
import { Link, useLocation } from "react-router";
import hamburgerIcon from "@/assets/vectors/hamburger-menu.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { HEADER_TRANSITION_NAME } from "@/constants/page-transition";
import { PATHS } from "@/constants/paths";
import { useIsPageTransitionAllowed } from "@/utils/page-transition/useIsPageTransitionAllowed";
import { usePageTransitionName } from "@/utils/page-transition/usePageTransitionName";
import { useFirstViewVisit } from "@/utils/storage/useFirstViewVisit";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { HeaderProps } from "./Header.types";
import { HeaderAccount } from "./HeaderAccount/HeaderAccount";
import { HeaderLogo } from "./HeaderLogo/HeaderLogo";
import { HeaderNav } from "./HeaderNav/HeaderNav";
import { HeaderSubBrand } from "./HeaderSubBrand/HeaderSubBrand";
import { isEduPath } from "./utils/isEduPath";
import { useHeaderMenu } from "./utils/useHeaderMenu";
import { useLogoPlayId } from "./utils/useLogoPlayId";

// The bar on top of every page. Its logo moves on the first visit of each
// view in the session (see `HeaderLogo`), and again each time the pointer
// enters it or the focus reaches it, and rests on the blue logo after.
// While a view gives way to another the bar is captured on its own, so it
// stays put while the content under it moves. On the pages of the
// educational section the logo is followed by the "Edu" sub-brand and leads
// to that section's landing.
export const Header = ({ routeId }: HeaderProps) => {
  const { menuId, isOpen, menuRef, buttonRef, toggle, close } = useHeaderMenu();
  const isFirstVisit = useFirstViewVisit(routeId);
  const logo = useLogoPlayId(isFirstVisit ? routeId : undefined);
  const transitionStyle = usePageTransitionName(HEADER_TRANSITION_NAME);
  const isTransitionAllowed = useIsPageTransitionAllowed();
  const isEdu = isEduPath(useLocation().pathname);

  return (
    <header
      className="relative w-full border-b border-[#d4e1e4] bg-white"
      style={transitionStyle}
    >
      <div className="mx-auto box-content flex max-w-300 items-center justify-between px-8 py-6">
        <Link
          to={isEdu ? PATHS.edu : PATHS.home}
          viewTransition={isTransitionAllowed}
          aria-label={
            isEdu ? t`myPolitics Edu - strona główna` : t`Strona główna`
          }
          className={`flex items-center ${FOCUS_CLASS_NAME}`}
          onPointerEnter={logo.replay}
          onFocus={logo.replay}
        >
          <HeaderLogo playId={logo.playId} />
          {isEdu && <HeaderSubBrand />}
        </Link>

        <div className="hidden items-center gap-3 md:flex">
          <HeaderNav variant="bar" onNavigate={close} />
          <HeaderAccount variant="bar" />
        </div>

        <Button
          ref={buttonRef}
          type="ghost"
          variant="primary"
          size="regular"
          isIconButton
          className={`-my-2 -mr-2.5 w-auto bg-transparent px-2.5 hover:bg-transparent md:hidden ${FOCUS_CLASS_NAME}`}
          aria-label={
            isOpen ? t`Zamknij menu nawigacji` : t`Otwórz menu nawigacji`
          }
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={toggle}
        >
          <span
            className={`${BUTTON_ICON_MASK_CLASS_NAME} h-4.75 w-5.25 mask-contain`}
            style={getIconMaskStyle(hamburgerIcon)}
          />
        </Button>
      </div>

      {isOpen && (
        <HeaderNav ref={menuRef} id={menuId} variant="menu" onNavigate={close}>
          <HeaderAccount variant="menu" onNavigate={close} />
        </HeaderNav>
      )}
    </header>
  );
};
