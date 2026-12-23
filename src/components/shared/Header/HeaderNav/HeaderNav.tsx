import { t } from "@lingui/core/macro";
import { matchPath, useLocation } from "react-router";
import { HEADER_NAV_LOOKS } from "./HeaderNav.constants";
import type { HeaderNavProps } from "./HeaderNav.types";
import { HeaderNavItem } from "./HeaderNavItem/HeaderNavItem";

export const HeaderNav = ({
  variant,
  onNavigate,
  id,
  ref,
  children,
}: HeaderNavProps) => {
  const { pathname } = useLocation();
  const { className, entries } = HEADER_NAV_LOOKS[variant];

  return (
    <nav
      ref={ref}
      id={id}
      aria-label={t`Nawigacja główna`}
      className={className}
    >
      {entries.map((entry) => (
        <HeaderNavItem
          key={entry.key}
          entry={entry}
          isActive={
            entry.isCurrent
              ? entry.isCurrent(pathname)
              : matchPath(entry.path, pathname) !== null
          }
          onNavigate={onNavigate}
        />
      ))}
      {children}
    </nav>
  );
};
