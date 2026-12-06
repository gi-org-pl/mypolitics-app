import type { MetaArgs } from "react-router";

import { LegacyRedirect } from "@/components/legal/LegacyRedirect/LegacyRedirect";
import { getLegacyRedirectMeta } from "@/utils/redirects/getLegacyRedirectMeta";

// The head of the page it leads to, with that page as the canonical address.
export const meta = ({ location, matches }: MetaArgs) =>
  getLegacyRedirectMeta(location.pathname, matches);

// The address of the terms in the legacy app, at /rules: it leads to the page that replaced it
// (`LEGACY_REDIRECTS`).
export default function RulesPage() {
  return <LegacyRedirect />;
}
