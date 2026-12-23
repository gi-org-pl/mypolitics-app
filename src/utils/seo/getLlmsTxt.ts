import { i18n } from "@lingui/core";

import { SITE_NAME, SITE_URL } from "@/constants/document";
import { LEGAL_CONTACT_EMAIL, LEGAL_DOCUMENT_PATHS } from "@/constants/legal";
import {
  LLMS_CONTACT,
  LLMS_METHOD_LINK,
  LLMS_ORGANIZATION_DESCRIPTION,
  LLMS_SECTION_TITLES,
  LLMS_SUMMARY,
} from "@/constants/llms";
import { ORGANIZATION_NAME, ORGANIZATION_URL } from "@/constants/organization";
import { PATHS } from "@/constants/paths";
import { QUIZ_PROJECT_IDS } from "@/constants/quiz";
import type { LegalDocumentKind } from "@/types/legal";
import type { QuizPageText } from "@/types/quiz-catalogue";
import { getAppQuizPage } from "@/utils/document/getAppQuizPage";
import { getLegalDocument } from "@/utils/legal/getLegalDocument";

import { toLlmsTxt } from "./toLlmsTxt";

// `/llms.txt` of the site (#411), in the language of the app: what the site
// is, a line per quiz with a page (the same quizzes as in the sitemap: those
// the app has a page for by itself, then those the build read from the API's
// list), how the results are worked out, the legal documents as Markdown, and
// the organisation and contact. No result is ever listed: a result address is
// a key to a person's views.
export const getLlmsTxt = (listed: readonly QuizPageText[] = []): string =>
  toLlmsTxt({
    title: SITE_NAME,
    summary: i18n._(LLMS_SUMMARY),
    sections: [
      {
        title: i18n._(LLMS_SECTION_TITLES.quizzes),
        links: [
          ...Object.keys(QUIZ_PROJECT_IDS).flatMap(
            (slug) => getAppQuizPage(slug) ?? [],
          ),
          ...listed,
        ].map(({ slug, name, description }) => ({
          name,
          url: `${SITE_URL}${PATHS.quiz(slug)}`,
          description,
        })),
      },
      {
        title: i18n._(LLMS_SECTION_TITLES.method),
        links: [
          {
            name: i18n._(LLMS_METHOD_LINK.name),
            url: PATHS.whitepaperPDF,
            description: i18n._(LLMS_METHOD_LINK.description),
          },
        ],
      },
      {
        title: i18n._(LLMS_SECTION_TITLES.documents),
        links: (
          Object.entries(LEGAL_DOCUMENT_PATHS) as [LegalDocumentKind, string][]
        ).map(([kind, path]) => {
          const { title, description } = getLegalDocument(kind);

          return { name: title, url: `${SITE_URL}${path}.md`, description };
        }),
      },
      {
        // The name of this section is part of the format and stays in English.
        title: "Optional",
        links: [
          {
            name: ORGANIZATION_NAME,
            url: ORGANIZATION_URL,
            description: i18n._(LLMS_ORGANIZATION_DESCRIPTION),
          },
          {
            name: i18n._(LLMS_CONTACT.name),
            url: `mailto:${LEGAL_CONTACT_EMAIL}`,
            description: i18n._(LLMS_CONTACT.description),
          },
        ],
      },
    ],
  });
