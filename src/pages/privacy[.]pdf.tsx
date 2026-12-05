import { LegacyRedirect } from "@/components/legal/LegacyRedirect/LegacyRedirect";

// The PDF of the privacy policy in the legacy app, which is dropped, at /privacy.pdf: it leads to the page that replaced it
// (`LEGACY_REDIRECTS`).
export default function PrivacyPdfPage() {
  return <LegacyRedirect />;
}
