import { LegacyRedirect } from "@/components/legal/LegacyRedirect/LegacyRedirect";

// The address of the terms in the legacy app, at /rules: it leads to the page that replaced it
// (`LEGACY_REDIRECTS`).
export default function RulesPage() {
  return <LegacyRedirect />;
}
