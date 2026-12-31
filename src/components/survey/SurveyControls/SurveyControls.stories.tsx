import type { Meta, StoryObj } from "@storybook/react-vite";
import { UPDATE_STORY_ARGS } from "storybook/internal/core-events";
import { addons } from "storybook/preview-api";
import { fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createNineQuestionSurvey } from "@/utils/vitest/survey/createNineQuestionSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { SurveyControls } from "./SurveyControls";

const quiz = createNineQuestionSurvey({ id: "story-controls-options" });

const meta = {
  title: "Survey/SurveyControls",
  component: SurveyControls,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    quizName: "Quiz Name",
    onPrevious: fn(),
    onReset: fn(),
  },
} satisfies Meta<typeof SurveyControls>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CategoryAndCount: Story = {
  args: {
    categoryName: "Światopogląd",
    questionsLeft: 11,
  },
};

export const LongCategoryName: Story = {
  args: {
    categoryName: "Polityka zagraniczna",
    questionsLeft: 11,
  },
};

export const QuizName: Story = {};

export const LongQuizName: Story = {
  args: {
    quizName: "Czy rozpoznasz przywódców państw świata?",
  },
};

export const Label: Story = {
  args: {
    label: "Prawie koniec!",
  },
};

export const PreviousLabel: Story = {
  args: {
    label: "Prawie koniec!",
    previousLabel: "Wróć",
  },
};

export const NumberChange: Story = {
  args: {
    categoryName: "Światopogląd",
    questionsLeft: 30,
  },
  play: async ({ id, args }) => {
    addons.getChannel().emit(UPDATE_STORY_ARGS, {
      storyId: id,
      updatedArgs: { questionsLeft: (args.questionsLeft ?? 30) - 1 },
    });
  },
};

export const ResetDialogOpen: Story = {
  args: {
    categoryName: "Światopogląd",
    questionsLeft: 11,
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Zacznij od nowa" }),
    );
  },
};

export const CountOnly: Story = {
  args: {
    questionsLeft: 11,
  },
};

export const CategoryOnly: Story = {
  args: {
    categoryName: "Światopogląd",
  },
};

export const PreviousDisabled: Story = {
  args: {
    categoryName: "Światopogląd",
    questionsLeft: 11,
    isPreviousDisabled: true,
  },
};

export const ResetDisabled: Story = {
  args: {
    categoryName: "Światopogląd",
    questionsLeft: 11,
    isResetDisabled: true,
  },
};

export const BothDisabled: Story = {
  args: {
    quizName: "Nazwa quizu",
    isPreviousDisabled: true,
    isResetDisabled: true,
  },
};

export const ZeroLeft: Story = {
  args: {
    categoryName: "Światopogląd",
    questionsLeft: 0,
  },
};

export const EmptyQuizName: Story = {
  args: {
    quizName: "",
  },
};

export const WithOptions: Story = {
  args: {
    survey: quiz,
    quizName: "Nazwa quizu",
    categoryName: "Światopogląd",
    questionsLeft: 11,
  },
  beforeEach: () => {
    getSurveySessionStore(quiz).setState(createStartedSession(quiz, 3), true);
  },
};
