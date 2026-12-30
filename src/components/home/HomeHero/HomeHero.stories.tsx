import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { useArrival } from "@/utils/motion/useArrival.fixtures";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { HomeHero } from "./HomeHero";
import { SAMPLE_IDENTITY_NAME } from "./HomeHero.constants";

const IDENTITY =
  QUIZ_CATALOGUE.find((quiz) => quiz.slug === "qt-2025") ?? QUIZ_CATALOGUE[0];

const meta = {
  title: "Home/HomeHero",
  component: HomeHero,
  // The start is a link, which needs a router; the decorator adds nothing
  // visible.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { quiz: IDENTITY },
} satisfies Meta<typeof HomeHero>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

// Another quiz put in the hero from the panel: its own name and description.
export const AnotherQuiz: Story = {
  args: {
    quiz: {
      ...IDENTITY,
      slug: "polityka-usa",
      name: "Polityka USA",
      description: "Do którego amerykańskiego stanu Ci najbliżej?",
    },
  },
};

// Without the sample identity the example takes the quiz's first one,
// "Międzynarodowa socjalistka", the longest name of the row.
export const LongIdentityName: Story = {
  args: {
    quiz: {
      ...IDENTITY,
      orientations: IDENTITY.orientations.filter(
        ({ name }) => name !== SAMPLE_IDENTITY_NAME,
      ),
    },
  },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

// The logo, the text and the start need no answer from the API.
export const Loading: Story = {
  args: { quiz: { ...IDENTITY, orientations: [] }, isLoading: true },
};

export const LoadingPhone: Story = {
  ...Loading,
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

// The quiz comes a moment after the story opens.
export const Arriving: Story = {
  render: () => {
    const isLoading = useArrival();

    return (
      <HomeHero
        quiz={isLoading ? { ...IDENTITY, orientations: [] } : IDENTITY}
        isLoading={isLoading}
      />
    );
  },
};
