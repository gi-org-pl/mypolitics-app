import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { QuizList } from "./QuizList";

const meta = {
  title: "Quiz/QuizList",
  component: QuizList,
  // The filters live in the address, which needs a router; a story starts
  // at the address of its parameters. The decorator adds nothing visible.
  decorators: [
    (Story, { parameters }) => (
      <MemoryRouter initialEntries={[parameters.address ?? "/quizzes"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { quizzes: QUIZ_CATALOGUE, status: "ready", onRetry: fn() },
} satisfies Meta<typeof QuizList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithActiveFilter: Story = {
  parameters: { address: "/quizzes?result=identity" },
};

export const WithSeveralFilters: Story = {
  parameters: { address: "/quizzes?result=ideology,party&length=short" },
};

export const NothingFound: Story = {
  parameters: { address: "/quizzes?q=kompas%20gospodarczy" },
};

export const Loading: Story = {
  args: { quizzes: [], status: "loading" },
};

export const LoadingPhone: Story = {
  ...Loading,
  globals: { viewport: { value: "iphone6" } },
};

export const Failed: Story = {
  args: { quizzes: [], status: "failed" },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};

export const PhoneWithActiveFilter: Story = {
  globals: { viewport: { value: "iphone6" } },
  parameters: { address: "/quizzes?result=identity" },
};
