import { LegacyRedirect } from "@/components/legal/LegacyRedirect/LegacyRedirect";

// The PDF of the terms in the legacy app, which is dropped, at /rules.pdf: it leads to the page that replaced it
// (`LEGACY_REDIRECTS`).
export default function RulesPdfPage() {
  return <LegacyRedirect />;
}
