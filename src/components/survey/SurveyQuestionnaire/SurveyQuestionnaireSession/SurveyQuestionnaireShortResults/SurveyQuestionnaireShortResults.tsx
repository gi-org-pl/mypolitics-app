import { SurveyShortResults } from "@/components/survey/SurveyShortResults/SurveyShortResults";
import type { SurveyPhaseContentProps } from "@/types/survey";

import { useShortResults } from "./utils/useShortResults";

// The last phase: the short card of the result, and the way to the full one.
// A result that fills no part of the card is opened at once.
export const SurveyQuestionnaireShortResults = (
  props: SurveyPhaseContentProps,
) => <SurveyShortResults {...useShortResults(props)} />;
