import type { LegacyRedirect } from "@/types/redirects";

import { PATHS } from "./paths";

// The redirect map of the legacy addresses (#292), one entry per address, to
// be turned into the host's permanent redirects when production moves to a
// host that can send them (#282). For now the legal documents (#302): the
// legacy terms page and the three PDF files, which are dropped. `/privacy`
// and `/gdpr` keep their addresses and need no entry.
export const LEGACY_REDIRECTS: LegacyRedirect[] = [
  { from: "/rules", to: PATHS.terms },
  { from: "/rules.pdf", to: PATHS.terms },
  { from: "/privacy.pdf", to: PATHS.privacy },
  { from: "/gdpr.pdf", to: PATHS.gdpr },
];
