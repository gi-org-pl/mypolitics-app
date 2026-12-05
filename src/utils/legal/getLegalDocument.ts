import { DEFAULT_LANGUAGE } from "@/constants/common";
import type { LegalDocumentData, LegalDocumentKind } from "@/types/legal";

// Every legal document of the app, parsed when the app is built
// (`legalDocumentPlugin`), by the path of its file.
const DOCUMENTS = import.meta.glob<LegalDocumentData>(
  "/src/assets/legal/*.md",
  {
    eager: true,
    import: "default",
  },
);

const findDocument = (
  kind: LegalDocumentKind,
  language: string,
): LegalDocumentData | undefined =>
  Object.entries(DOCUMENTS).find(([path]) =>
    path.endsWith(`/${kind}.${language}.md`),
  )?.[1];

// A legal document in a language. The language is part of the file name
// (`terms.pl.md`, later `terms.en.md`); a language the document is not
// written in gets the default one.
export const getLegalDocument = (
  kind: LegalDocumentKind,
  language: string = DEFAULT_LANGUAGE,
): LegalDocumentData => {
  const document =
    findDocument(kind, language) ?? findDocument(kind, DEFAULT_LANGUAGE);

  if (!document) throw new Error(`No legal document "${kind}"`);

  return document;
};
