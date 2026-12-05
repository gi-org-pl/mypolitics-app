import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";
import { PATHS } from "@/constants/paths";

import type { QuizStartLinkProps } from "./QuizStartLink.types";

// The primary action of the landing page of a quiz: a 56 px pill that opens
// the questionnaire. It is a real link, so the address is in the HTML.
export const QuizStartLink = ({ slug }: QuizStartLinkProps) => (
  <Button
    asChild
    type="primary"
    variant="primary"
    className={`h-14 px-6 text-lg leading-none font-bold ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
  >
    <Link to={PATHS.survey(slug)}>
      <Trans>Rozwiąż quiz</Trans>
    </Link>
  </Button>
);
