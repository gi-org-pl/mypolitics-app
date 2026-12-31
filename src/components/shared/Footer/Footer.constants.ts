import { msg } from "@lingui/core/macro";

import { PATHS } from "@/constants/paths";

import type { FooterColumnContent } from "./Footer.types";
import { FooterConsentButton } from "./FooterConsentButton/FooterConsentButton";
import { FooterMotionButton } from "./FooterMotionButton/FooterMotionButton";

// What the footer offers, on every page. A new link is one entry in the column
// it belongs to; a new column takes its place beside the others by itself.
export const FOOTER_COLUMNS: FooterColumnContent[] = [
  {
    key: "product",
    heading: msg`myPolitics`,
    items: [
      { key: "quizzes", label: msg`Quizy`, href: PATHS.quizzes },
      { key: "edu", label: msg`Edukacja`, href: PATHS.edu },
      { key: "create", label: msg`Stwórz quiz`, href: PATHS.editorLanding },
      {
        key: "how-it-works",
        label: msg`Jak liczymy wyniki`,
        href: PATHS.howItWorks,
      },
      { key: "data", label: msg`Dane`, href: PATHS.data, external: true },
    ],
  },
  {
    key: "documents",
    heading: msg`Dokumenty`,
    items: [
      { key: "terms", label: msg`Regulamin`, href: PATHS.terms },
      { key: "privacy", label: msg`Prywatność`, href: PATHS.privacy },
      { key: "gdpr", label: msg`RODO`, href: PATHS.gdpr },
    ],
  },
  {
    key: "foundation",
    heading: msg`Fundacja`,
    items: [
      // The app has no page about itself: the team behind it is the foundation.
      {
        key: "about",
        label: msg`O nas`,
        href: PATHS.generacjaInnowacja,
        external: true,
      },
      {
        key: "contact",
        label: msg`Kontakt`,
        href: PATHS.generacjaInnowacjaContact,
        external: true,
      },
    ],
  },
  {
    key: "settings",
    heading: msg`Ustawienia`,
    items: [
      { key: "consent", Control: FooterConsentButton },
      { key: "motion", Control: FooterMotionButton },
    ],
  },
];
