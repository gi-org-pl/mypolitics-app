import { MOCK_LANGUAGE } from "@/constants/quiz-mocks";
import type { ResultInputRequest } from "@/services/api/schemas/resultInput";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import type { MockResultReply, MockSurveyReply } from "@/types/quiz-mock";
import { SurveyLoadStatus } from "@/types/survey";
import { getDoneQuestions } from "@/utils/running-state/progress/getDoneQuestions";
import { getRunningScores } from "@/utils/running-state/scores/getRunningScores";

// The result of a mock quiz as the API sends it once calculated
// (`GET /v1/result/{id}`). The scores are the app's own running scores of the
// answers handed in, the survey read as the app reads it: what the taker saw
// during the quiz is what the result says.
export const calculateMockResult = (
  input: ResultInputRequest,
  surveyReply: MockSurveyReply,
): MockResultReply => {
  const read = readSurvey(surveyReply, [], surveyReply.id, MOCK_LANGUAGE);
  const scores =
    read.status === SurveyLoadStatus.Ready
      ? getRunningScores(
          read.survey,
          getDoneQuestions(read.survey, input.answers),
          input.prioritizedCategories,
        )
      : {};

  return {
    id: input.sessionId,
    surveyId: input.surveyId,
    results: {
      orientations: Object.entries(scores).map(([id, score]) => ({
        id,
        points: score.points,
        maxPossible: score.maximum,
      })),
    },
    answers: input.answers,
    prioritizedCategories: input.prioritizedCategories.map((id) => ({ id })),
  };
};
