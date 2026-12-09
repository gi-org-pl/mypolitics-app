import { Trans } from "@lingui/react/macro";

import { InfoCards } from "../InfoCards/InfoCards";
import { EDU_USES } from "./EduUses.constants";

// The uses of the educational quizzes on /edu: six short cards in the
// page's column, between the quizzes and the guide.
export const EduUses = () => (
  <InfoCards heading={<Trans>Zastosowania</Trans>} items={EDU_USES} isBare />
);
