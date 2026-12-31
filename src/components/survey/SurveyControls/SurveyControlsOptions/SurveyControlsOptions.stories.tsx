import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import type { Survey, SurveySession } from "@/types/survey";
import { forgetDemographics } from "@/utils/survey/remembered-demographics/forgetDemographics";
import { rememberDemographics } from "@/utils/survey/remembered-demographics/rememberDemographics";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";
import { createNineQuestionSurvey } from "@/utils/vitest/survey/createNineQuestionSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { SurveyControlsOptions } from "./SurveyControlsOptions";

// A story of a session, put in the store - and by it in the storage - before
// the button renders.
const toStory = (survey: Survey, session: SurveySession): Story => ({
  args: { survey },
  beforeEach: () => {
    getSurveySessionStore(survey).setState(session, true);
  },
});

const longQuiz = createNineQuestionSurvey({ id: "story-options-long" });
const shortQuiz = createSurvey({ id: "story-options-short" });

const meta = {
  title: "Survey/SurveyControls/SurveyControlsOptions",
  component: SurveyControlsOptions,
  args: { survey: longQuiz, isResetDisabled: false, onReset: fn() },
} satisfies Meta<typeof SurveyControlsOptions>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithCheckpoints: Story = toStory(
  longQuiz,
  createStartedSession(longQuiz, 3),
);

export const ResetOnly: Story = toStory(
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
