import type { EduDownload, EduScenario, EduScenarioCard } from "@/types/edu";
import type { QuizCardEntry } from "@/types/quiz-catalogue";

// The cards of the scenarios: each scenario with the card of its quiz, when
// that quiz is among the published ones, and the addresses of its two files,
// when they are uploaded.
export const toEduScenarioCards = (
  scenarios: readonly EduScenario[],
  quizzes: readonly QuizCardEntry[],
  downloads: readonly EduDownload[],
): EduScenarioCard[] => {
  const urlOf = (id: string) => downloads.find((file) => file.id === id)?.url;

  return scenarios.map((scenario) => ({
    scenario,
    quiz: quizzes.find((quiz) => quiz.slug === scenario.quizSlug),
    scenarioUrl: urlOf(scenario.scenarioFileId),
    worksheetUrl: urlOf(scenario.worksheetFileId),
  }));
};
