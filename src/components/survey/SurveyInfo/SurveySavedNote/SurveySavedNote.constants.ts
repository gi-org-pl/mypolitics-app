import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { SavedStatus } from "../SurveyInfo.types";

export const SAVED_STATUS_TEXTS: Record<SavedStatus, MessageDescriptor> = {
  waiting: msg`Zapis w tej przeglądarce`,
  saved: msg`Zapisano w tej przeglądarce`,
  failed: msg`Brak zapisu w przeglądarce`,
};
