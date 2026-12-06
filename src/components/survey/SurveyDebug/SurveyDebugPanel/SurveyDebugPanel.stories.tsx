import type { Meta, StoryObj } from "@storybook/react-vite";

import type { SurveySession } from "@/types/survey";
import { debugSurvey } from "@/utils/survey/debug/debugSurvey.fixtures";
import { fillSessionAnswers } from "@/utils/survey/debug/fillSessionAnswers";
import { toAnswerPicker } from "@/utils/survey/debug/toAnswerPicker";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { SurveyDebugPanel } from "./SurveyDebugPanel";

const meta = {
  title: "Survey/SurveyDebugPanel",
  component: SurveyDebugPanel,
  args: { survey: debugSurvey },
} satisfies Meta<typeof SurveyDebugPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

// A story of a session: put in the store before the panel renders.
const withSession = (session: SurveySession): Story => ({
  beforeEach: () => {
    getSurveySessionStore(debugSurvey).setState(session, true);
  },
});

export const AtTheStart: Story = withSession(createStartedSession(debugSurvey));

export const TwoQuestionsAnsweredAsTheLeft: Story = withSession(
  fillSessionAnswers(
    debugSurvey,
    createStartedSession(debugSurvey),
    toAnswerPicker("left"),
    "all",
    2,
  ),
);
