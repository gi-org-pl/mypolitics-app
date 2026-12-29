import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { SurveyType } from "@/types/admin";

// The types of a quiz, in the order of the segments.
export const QUIZ_TYPE_OPTIONS: { id: SurveyType; label: MessageDescriptor }[] =
  [
    { id: "OFFICIAL", label: msg`Oficjalny` },
    { id: "COMMUNITY", label: msg`Społecznościowy` },
  ];
