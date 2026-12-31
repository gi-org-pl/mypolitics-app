import type {
  DemographicsValues,
  Survey,
  SurveySession,
  SurveySessionConfig,
} from "@/types/survey";
import { leaveSessionDemographics } from "@/utils/survey/demographics/leaveSessionDemographics";
import { setSessionDemographics } from "@/utils/survey/demographics/setSessionDemographics";

// A session that has just come to the demographics goes past them with the
// remembered values, as if the person had picked them and gone on. With
// nothing remembered it stays and the person is asked.
export const fillSessionDemographics = (
  survey: Survey,
  session: SurveySession,
  remembered: DemographicsValues | undefined,
  config?: SurveySessionConfig,
): SurveySession =>
  session.phase === "demographics" && remembered
    ? leaveSessionDemographics(
        survey,
        setSessionDemographics(survey, session, remembered),
        true,
        config,
      )
    : session;
