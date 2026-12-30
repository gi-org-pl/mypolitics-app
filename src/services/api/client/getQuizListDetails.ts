import { QUIZ_LIST_DETAILS_TIMEOUT_MS } from "@/constants/quiz-list";
import {
  type QuizListDetails,
  quizListDetailsSchema,
} from "@/services/api/schemas/quizListItem";
import { readQuizOrientations } from "@/services/api/utils/orientation/readQuizOrientations";
import { readSurveyResultModules } from "@/services/api/utils/result-module/readSurveyResultModules";
import { getModuleResultKinds } from "@/utils/quiz-catalogue/getModuleResultKinds";

import { getResultSections } from "./getResultSections";
import { getSurveyReply } from "./getSurveyReply";

// The modules are read in Polish whatever language the list is asked for in:
// the kinds are told from the Polish words of their titles
// (`getModuleResultKinds`).
const MODULES_LANGUAGE = "pl";

// What the list of quizzes leaves out about one of them, read from the quiz
// itself: its details and, from its result modules (asked for next to the
// quiz, in one go), the kinds of result it gives. It never rejects: a quiz
// that cannot be read in time gives nothing, and its card shows what the list
// says; modules that cannot be read, when the app keeps none for the quiz, leave the
// kinds to its orientations.
export const getQuizListDetails = async (
  surveyId: string,
  language: string,
): Promise<QuizListDetails | undefined> => {
  const options = { timeoutMs: QUIZ_LIST_DETAILS_TIMEOUT_MS };

  try {
    const [reply, sections] = await Promise.all([
      getSurveyReply(surveyId, language, options),
      getResultSections(surveyId, MODULES_LANGUAGE, options),
    ]);
    const details = quizListDetailsSchema.safeParse(reply).data;

    if (!details) return undefined;

    const orientations = readQuizOrientations(details.orientations, {
      isOfficialQuiz: false,
    });
    // Sections that could not be read are read as none: a quiz the app keeps
    // modules for (the identity and the presidential quizzes) has them all the
    // same, by its identifier.
    const resultKinds = getModuleResultKinds(
      readSurveyResultModules(
        sections,
        { surveyId, language: MODULES_LANGUAGE },
        {
          orientationIds: new Set(orientations.map(({ id }) => id)),
          axisIds: new Set(),
        },
        orientations,
      ),
      orientations,
    );

    // A quiz whose day is not told is still a quiz that was read.
    return {
      ...details,
      createdAt: details.createdAt ?? null,
      ...(resultKinds === undefined ? {} : { resultKinds }),
    };
  } catch {
    return undefined;
  }
};
