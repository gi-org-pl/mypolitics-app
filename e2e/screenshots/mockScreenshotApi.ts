import type { Page } from "@playwright/test";

import { CONSENT_STORAGE_KEY } from "../../src/constants/consent";
import { mockAuthApi } from "../account/mockAuthApi";
import { createDecidedConsent } from "../consent/createDecidedConsent";
import { mockStudyQuiz } from "../edu/mockStudyQuiz";
import { mockEmptyQuizList } from "../quiz/mockEmptyQuizList";
import { aboutQuizFixture } from "../quiz/quiz-about.fixture";
import { mockResultsApi } from "../results/mockResultsApi";
import { resultSectionsFixture } from "../results/result.fixture";
import { mockSurveyApi } from "../survey/mockSurveyApi";
import { axisSurveyFixture } from "../survey/survey-axis.fixture";
import { checkpointSurveyFixture } from "../survey/survey-checkpoint.fixture";

// One module with one axis and no header: the least a result may show.
const shortResultSections = resultSectionsFixture
  .slice(1, 2)
  .map((section) => ({ ...section, axisIds: section.axisIds?.slice(0, 1) }));

// Prepares a page for the screenshots workflow (.github/workflows/screenshots.yml):
// a route is answered by the API mocks of the e2e suite, so a picture only
// ever shows its fixtures - the result of /results/<RESULT_ID> of
// e2e/results/result.fixture.ts, or a result shorter than a desktop screen
// with `?short`, the quiz of e2e/survey/survey-axis.fixture.ts on a quiz address
// in the debug mode (`?debug`), whose panel then has orientations and an axis to
// show, the quiz of e2e/survey/survey-checkpoint.fixture.ts, long enough for a
// checkpoint, with `?checkpoints`, the quiz of e2e/quiz/quiz-about.fixture.ts,
// with a description, authors and a funder, on a quiz or result address with
// `?funding`, the listed quiz of the youth democracy survey on its page
// (/edu/youth-democracy-2027), no listed quiz with `?empty`, and the quiz of
// e2e/survey/survey.fixture.ts everywhere else, signed out. The cookie question is answered, so its dialog covers no page.
// A story needs no API.
const mockScreenshotApi = async (
  page: Page,
  shot: { kind: "story" | "route"; target: string },
) => {
  if (shot.kind !== "route") return;

  await page.addInitScript(
    ([key, value]) => window.localStorage.setItem(key, value),
    [CONSENT_STORAGE_KEY, createDecidedConsent()] as const,
  );
  await mockAuthApi(page);

  if (shot.target.startsWith("/results/")) {
    await mockResultsApi(page, {
      ...(/[?&]short\b/.test(shot.target) && { sections: shortResultSections }),
      ...(/[?&]funding\b/.test(shot.target) && { survey: aboutQuizFixture }),
    });
  } else if (/[?&]funding\b/.test(shot.target)) {
    await mockSurveyApi(page, aboutQuizFixture, resultSectionsFixture);
  } else if (/[?&]debug\b/.test(shot.target)) {
    await mockSurveyApi(page, axisSurveyFixture);
  } else if (/[?&]checkpoints\b/.test(shot.target)) {
    await mockSurveyApi(page, checkpointSurveyFixture);
  } else {
    await mockSurveyApi(page);
  }

  if (shot.target.startsWith("/edu/youth-democracy-2027")) {
    await mockStudyQuiz(page);
  }

  if (/[?&]empty\b/.test(shot.target)) await mockEmptyQuizList(page);
};

export default mockScreenshotApi;
