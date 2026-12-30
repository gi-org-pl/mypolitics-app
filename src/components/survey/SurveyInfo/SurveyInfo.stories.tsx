import type { Meta, StoryObj } from "@storybook/react-vite";
import { spyOn } from "storybook/test";

import type { Survey, SurveySession } from "@/types/survey";
import { forgetDemographics } from "@/utils/survey/remembered-demographics/forgetDemographics";
import { rememberDemographics } from "@/utils/survey/remembered-demographics/rememberDemographics";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";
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

const startedQuiz = createNineQuestionSurvey({ id: "story-info-started" });
const refusedQuiz = createNineQuestionSurvey({ id: "story-info-refused" });
const shortQuiz = createSurvey({ id: "story-info-short" });

const meta = {
  title: "Survey/SurveyInfo",
  component: SurveyInfo,
  args: { survey: startedQuiz },
} satisfies Meta<typeof SurveyInfo>;

export default meta;

type Story = StoryObj<typeof meta>;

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

export const WithRememberedDemographics: Story = {
  args: { survey: shortQuiz },
  beforeEach: () => {
    getSurveySessionStore(shortQuiz).setState(
      createStartedSession(shortQuiz, 3),
      true,
    );
    rememberDemographics(COMPLETE_DEMOGRAPHICS);

    return forgetDemographics;
  },
};
