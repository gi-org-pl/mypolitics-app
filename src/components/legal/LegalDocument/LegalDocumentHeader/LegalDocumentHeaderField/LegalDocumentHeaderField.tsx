import type { LegalDocumentHeaderFieldProps } from "./LegalDocumentHeaderField.types";

// One fact under the title of a document - its version or one of its
// dates: the name of the fact, then its value in bold.
export const LegalDocumentHeaderField = ({
  term,
  value,
}: LegalDocumentHeaderFieldProps) => (
  <div className="flex gap-1">
    <dt className="after:content-[':']">{term}</dt>
    <dd className="font-bold">{value}</dd>
  </div>
);
