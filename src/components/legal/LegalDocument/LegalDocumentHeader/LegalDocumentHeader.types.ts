export interface LegalDocumentHeaderProps {
  title: string;
  version: string;
  // ISO dates (YYYY-MM-DD).
  lastUpdated: string;
  effectiveFrom?: string;
}
