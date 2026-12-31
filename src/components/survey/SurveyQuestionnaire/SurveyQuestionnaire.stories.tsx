import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, spyOn, userEvent, waitFor, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SURVEY_SESSION_CONFIG } from "@/constants/survey";
import {
  SWIPE_CARD_ATTRIBUTE,
  SWIPE_MEDIA_QUERY,
  SWIPE_STILL_ATTRIBUTE,
} from "@/constants/survey-swipe";
import { SWIPE_GLASS_ATTRIBUTE } from "@/constants/survey-swipe-glass";
import { SurveyLoadStatus } from "@/types/survey";
import type { SwipePoint } from "@/types/survey-swipe";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { isSwipeLocked } from "@/utils/survey/swipe/isSwipeLocked";
import { swipeDemoSeenFlag } from "@/utils/survey/swipe/swipeFlags";
import { dispatchTouch } from "@/utils/vitest/survey/swipe/dispatchTouch";

import { SurveyQuestionnaire } from "./SurveyQuestionnaire";
import {
  categorySelect,
  categorySelectAtLimit,
  demographics,
  demographicsComplete,
  emailCapture,
  type QuestionnaireFixture,
  questions,
  questionsCustomAnswers,
  questionsFirst,
  questionsHiddenCategory,
  questionsKnowledge,
  questionsLongStatement,
  swipeDown,
  swipeLeft,
  swipeMiddleAnswer,
  swipeOnward,
  swipeRight,
  swipeSlanted,
  swipeStill,
  swipeUp,
} from "./SurveyQuestionnaire.fixtures";

// A story of a session: the quiz as read, and its session put in the store
// before the screen renders. No story makes a request.
const toStory = ({ survey, session }: QuestionnaireFixture): Story => ({
  args: { load: { status: SurveyLoadStatus.Ready, survey } },
  beforeEach: () => {
    getSurveySessionStore(survey).setState(session, true);
  },
});

// A story of a quiz answered by swiping: the browser is told it is on a phone,
// and whether the person asked for less motion.
const toSwipeStory = (
  fixture: QuestionnaireFixture,
  { isMotionReduced = false, isDemoSeen = true } = {},
): Story => ({
  ...toStory(fixture),
  // The card is cut off at the edge of the screen, past the margin of a story.
  decorators: (Story) => (
    <div className="-mx-4 overflow-x-clip px-4">
      <Story />
    </div>
  ),
  beforeEach: () => {
    const matchMedia = window.matchMedia.bind(window);
    const answers = new Map([
      [SWIPE_MEDIA_QUERY, true],
      ["(prefers-reduced-motion: reduce)", isMotionReduced],
    ]);
    const media = spyOn(window, "matchMedia").mockImplementation((query) => {
      const list = matchMedia(query);

      return answers.has(query)
        ? Object.defineProperty(list, "matches", { value: answers.get(query) })
        : list;
    });

    swipeDemoSeenFlag.set(isDemoSeen);
    getSurveySessionStore(fixture.survey).setState(fixture.session, true);

    return () => media.mockRestore();
  },
});

// The card held by a finger that has gone so far (px), and is not let go of.
const holdCard = async (canvasElement: HTMLElement, { x, y }: SwipePoint) => {
  const card = canvasElement.querySelector<HTMLElement>(
    `[${SWIPE_CARD_ATTRIBUTE}]`,
  );

  if (!card) throw new Error("There is no card to swipe");

  // The card follows a finger only once its content is in place.
  await waitFor(() => expect(card.style.touchAction).not.toBe(""));
  await waitFor(() => expect(isSwipeLocked(card)).toBe(false));

  const { left, top, width, height } = card.getBoundingClientRect();
  const finger = { x: left + width / 2, y: top + height / 3 };

  dispatchTouch(card, "touchstart", [finger]);
  dispatchTouch(card, "touchmove", [{ x: finger.x + x, y: finger.y + y }]);

  await expect(card).toHaveAttribute(SWIPE_GLASS_ATTRIBUTE);
  // The colour of the page runs after the card.
  await new Promise((resolve) => setTimeout(resolve, 800));
};

const meta = {
  title: "Survey/SurveyQuestionnaire",
  component: SurveyQuestionnaire,
  parameters: {
    viewport: {
      options: INITIAL_VIEWPORTS,
    },
  },
  args: {
    load: { status: SurveyLoadStatus.Loading },
    onRetry: fn(),
    onResultOpen: fn(),
  },
} satisfies Meta<typeof SurveyQuestionnaire>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Loading: Story = {};

export const FailedToLoad: Story = {
  args: { load: { status: SurveyLoadStatus.Failed } },
};

export const CategorySelect: Story = toStory(categorySelect);

export const CategorySelectAtLimit: Story = toStory(categorySelectAtLimit);

export const Questions: Story = toStory(questions);

export const QuestionsCustomAnswers: Story = toStory(questionsCustomAnswers);

export const QuestionsHiddenCategory: Story = toStory(questionsHiddenCategory);

export const QuestionsKnowledge: Story = toStory(questionsKnowledge);

export const QuestionsKnowledgeAnswered: Story = {
  ...toStory(questionsKnowledge),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("button", { name: "San Diego" }));

    await expect(
      await canvas.findByRole("button", { name: "Dalej" }),
    ).toBeVisible();
  },
};

export const QuestionsFirst: Story = toStory(questionsFirst);

export const QuestionsLongStatement: Story = toStory(questionsLongStatement);

export const SwipeRight: Story = {
  ...toSwipeStory(swipeRight),
  play: ({ canvasElement }) => holdCard(canvasElement, { x: 120, y: 12 }),
};

export const SwipeLeft: Story = {
  ...toSwipeStory(swipeLeft),
  play: ({ canvasElement }) => holdCard(canvasElement, { x: -120, y: 0 }),
};

export const SwipeUp: Story = {
  ...toSwipeStory(swipeUp),
  play: ({ canvasElement }) => holdCard(canvasElement, { x: 0, y: -120 }),
};

export const SwipeDown: Story = {
  ...toSwipeStory(swipeDown),
  play: ({ canvasElement }) => holdCard(canvasElement, { x: 0, y: 120 }),
};

export const SwipeSlanted: Story = {
  ...toSwipeStory(swipeSlanted),
  play: ({ canvasElement }) => holdCard(canvasElement, { x: 90, y: -60 }),
};

export const SwipeMiddleAnswer: Story = {
  ...toSwipeStory(swipeMiddleAnswer),
  play: ({ canvasElement }) => holdCard(canvasElement, { x: 120, y: 12 }),
};

// There is nothing to answer, so no colour comes with the card.
export const SwipeOnward: Story = {
  ...toSwipeStory(swipeOnward),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("button", { name: "Pomiń" }));
    await canvas.findByRole("region", { name: "Checkpoint" });
    await holdCard(canvasElement, { x: 120, y: 12 });
  },
};

// What a new browser shows a person who asked for less motion, in place of
// the card that goes to each side.
export const SwipeStill: Story = {
  ...toSwipeStory(swipeStill, { isMotionReduced: true, isDemoSeen: false }),
  play: () =>
    waitFor(
      () =>
        expect(document.documentElement).toHaveAttribute(SWIPE_STILL_ATTRIBUTE),
      { timeout: 3000 },
    ),
};

export const Demographics: Story = toStory(demographics);

export const DemographicsComplete: Story = toStory(demographicsComplete);

// The phase exists only in a build that has the address of the endpoint, so
// the story reads the switch as on, and as it was again when the story is
// left. The card makes no request.
export const EmailCapture: Story = {
  ...toStory(emailCapture),
  beforeEach: () => {
    const emailSwitch = spyOn(
      SURVEY_SESSION_CONFIG,
      "isEmailSendingSetUp",
      "get",
    ).mockReturnValue(true);

    getSurveySessionStore(emailCapture.survey).setState(
      emailCapture.session,
      true,
    );

    return () => emailSwitch.mockRestore();
  },
};
