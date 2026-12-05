import { LegacyRedirect } from "@/components/legal/LegacyRedirect/LegacyRedirect";

// The PDF of the page on data processing in the legacy app, which is dropped, at /gdpr.pdf: it leads to the page that replaced it
// (`LEGACY_REDIRECTS`).
export default function GdprPdfPage() {
  return <LegacyRedirect />;
}
