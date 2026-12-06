import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { MyQuizzes } from "./MyQuizzes";
import {
  createStoryState,
  loadStoryPreview,
  STORY_QUIZZES,
} from "./MyQuizzes.fixtures";

const meta = {
  title: "Editor/MyQuizzes",
  component: MyQuizzes,
  args: {
    state: createStoryState(),
    loadPreview: loadStoryPreview,
    copyToDevice: fn(async () => undefined),
  },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={["/editor"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof MyQuizzes>;

export default meta;

type Story = StoryObj<typeof meta>;

// Every status, the device drafts among the account's quizzes.
export const List: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
};

export const FilterReturned: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: /^Do poprawy/ }),
    );
  },
};

export const MenuOfDraft: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Szkoła marzeń",
      }),
    );
  },
};

export const MenuOfPublished: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Samorząd od podszewki",
      }),
    );
  },
};

export const PhoneSheet: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Szkoła marzeń",
      }),
    );
  },
};

export const Empty: Story = {
  args: { state: createStoryState({ quizzes: [], account: "ready" }) },
};

export const EmptyPhone: Story = {
  ...Empty,
  globals: { viewport: { value: "mobile1" } },
};

export const Loading: Story = {
  args: {
    state: createStoryState({
      isLoading: true,
      quizzes: [],
      account: "loading",
    }),
  },
};

export const SignedOut: Story = {
  args: {
    state: createStoryState({
      quizzes: STORY_QUIZZES.filter(({ source }) => source === "device"),
      account: "signed-out",
    }),
  },
};

export const AccountFailed: Story = {
  args: {
    state: createStoryState({
      quizzes: STORY_QUIZZES.filter(({ source }) => source === "device"),
      account: "failed",
    }),
  },
};

// The account's quizzes on their way after the drafts.
export const AccountLoading: Story = {
  args: {
    state: createStoryState({
      quizzes: STORY_QUIZZES.filter(({ source }) => source === "device"),
      account: "loading",
    }),
  },
};

// Quizzes whose pictures could not be read keep the plain dark card.
export const NoPreviews: Story = {
  args: { loadPreview: async () => undefined },
};
