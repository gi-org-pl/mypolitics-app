import { msg } from "@lingui/core/macro";
import { PATHS } from "@/constants/paths";
import type { LinkItem } from "./FooterLegal.types";

// Only pages that exist: the about page (`PATHS.about`) returns here in the
// change that gives it a page.
export const LEGAL_LINKS: LinkItem[] = [
  { label: msg`Regulamin`, href: PATHS.terms },
  { label: msg`Prywatność`, href: PATHS.privacy },
];
