import type { MetaArgs } from "react-router";

import { LegacyRedirect } from "@/components/legal/LegacyRedirect/LegacyRedirect";
import { getLegacyRedirectMeta } from "@/utils/redirects/getLegacyRedirectMeta";

// The head of the page it leads to, with that page as the canonical address.
export const meta = ({ location, matches }: MetaArgs) =>
  getLegacyRedirectMeta(location.pathname, matches);

// The PDF of the page on data processing in the legacy app, which is dropped, at /gdpr.pdf: it leads to the page that replaced it
// (`LEGACY_REDIRECTS`).
export default function GdprPdfPage() {
  return <LegacyRedirect />;
}
