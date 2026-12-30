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
      slug: "polityka-usa-2022",
      name: "Polityka USA",
      description: "Do którego amerykańskiego stanu Ci najbliżej?",
    },
  },
};

// The longest names a quiz has for an identity, as the only example of the
// card, on the narrowest phone: the name wraps between words and never inside
// one.
const withOnlyName = (name: string) => ({
  ...IDENTITY,
  orientations: [{ ...IDENTITY.orientations[0], name }],
});

export const SampleLongWord: Story = {
  args: { quiz: withOnlyName("Socjaldemokrata") },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

export const SampleLongTwoWords: Story = {
  args: { quiz: withOnlyName("Chrześcijański demokrata") },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

// The real titles from the API: the identity quiz, whose longest word is the
// widest a name has, and the longest title of all, at the width of a phone.
export const RealIdentityTitle: Story = {
  args: { quiz: { ...IDENTITY, name: "myPolitics Quiz Tożsamościowy" } },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

export const LongestTitle: Story = {
  args: {
    quiz: {
      ...IDENTITY,
      name: "Młodzieżowy radny w praktyce - prawa i możliwości",
      description: "Poznaj prawa i możliwości młodzieżowego radnego.",
    },
  },
  globals: { viewport: { value: "mobile1", isRotated: false } },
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

export const Loading: Story = {
  args: { quiz: undefined },
};

export const LoadingPhone: Story = {
  ...Loading,
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

// The quiz comes a moment after the story opens.
export const Arriving: Story = {
  render: () => {
    const isLoading = useArrival();

    return <HomeHero quiz={isLoading ? undefined : IDENTITY} />;
  },
};
