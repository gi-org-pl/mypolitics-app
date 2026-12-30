import type { Meta, StoryObj } from "@storybook/react-vite";
import { spyOn } from "storybook/test";

import type { Survey, SurveySession } from "@/types/survey";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createNineQuestionSurvey } from "@/utils/vitest/survey/createNineQuestionSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { SurveyInfo } from "./SurveyInfo";

// A story of a session, put in the store - and by it in the storage - before
// the line renders.
const toStory = (survey: Survey, session: SurveySession): Story => ({
  args: { survey },
  beforeEach: () => {
    getSurveySessionStore(survey).setState(session, true);
  },
});

const newQuiz = createNineQuestionSurvey({ id: "story-info-new" });
const startedQuiz = createNineQuestionSurvey({ id: "story-info-started" });
const refusedQuiz = createNineQuestionSurvey({ id: "story-info-refused" });
const shortQuiz = createSurvey({ id: "story-info-short" });

const meta = {
  title: "Survey/SurveyInfo",
  component: SurveyInfo,
  args: { survey: newQuiz },
} satisfies Meta<typeof SurveyInfo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const BeforeTheFirstAnswer: Story = toStory(
  newQuiz,
  createStartedSession(newQuiz),
);

export const Saved: Story = toStory(
  startedQuiz,
  createStartedSession(startedQuiz, 3),
);

export const StorageRefused: Story = {
  args: { survey: refusedQuiz },
  beforeEach: () => {
    const write = spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Full", "QuotaExceededError");
    });

    getSurveySessionStore(refusedQuiz).setState(
      createStartedSession(refusedQuiz, 3),
      true,
    );

    return () => write.mockRestore();
  },
};

export const WithoutCheckpoints: Story = toStory(
  shortQuiz,
  createStartedSession(shortQuiz, 3),
);
