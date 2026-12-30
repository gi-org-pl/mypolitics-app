import { msg } from "@lingui/core/macro";
import { PATHS } from "@/constants/paths";
import type { LinkItem } from "./FooterLegal.types";

export const LEGAL_LINKS: LinkItem[] = [
  { label: msg`Edukacja`, href: PATHS.edu },
  { label: msg`Jak liczymy wyniki`, href: PATHS.howItWorks },
  { label: msg`Regulamin`, href: PATHS.terms },
  { label: msg`Prywatność`, href: PATHS.privacy },
  // The app has no page about itself: the team behind it is the foundation.
  { label: msg`O nas`, href: PATHS.generacjaInnowacja },
];
