import { SITE_NAME, SITE_URL } from "@/constants/document";
import { toRobots } from "@/utils/document/toRobots";
import { useDocumentTitle } from "@/utils/dom/useDocumentTitle";

import type { QuizClientHeadProps } from "./QuizClientHead.types";

// The head tags of a quiz page that only the browser can know, because only
// the browser reads the quiz (a quiz of the community, #837): the title of
// the document, followed by the name of the site, for as long as the page
// is there, the robots tag - which the page's `meta` leaves out for such an
// address - and the canonical address when there is one. React places the
// tags in the head of the document.
export const QuizClientHead = ({
  title,
  path,
  noIndex = false,
}: QuizClientHeadProps) => {
  useDocumentTitle(`${title} | ${SITE_NAME}`);

  return (
    <>
      <meta name="robots" content={toRobots(noIndex)} />
      {path !== undefined && (
        <link rel="canonical" href={`${SITE_URL}${path}`} />
      )}
    </>
  );
};
