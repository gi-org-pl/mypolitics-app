import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";

import { EditorLandingHero } from "./EditorLandingHero";

const { quizzes } = getLandingQuizzes(EDITOR_LANDING_QUIZZES.teachers);

const meta = {
  title: "EditorLanding/EditorLandingHero",
  component: EditorLandingHero,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: {
    title: "Quiz na Twoją lekcję",
    lead: "Podajesz temat lekcji, a AI układa quiz, który uczniowie zrobią na telefonach.",
    text: "Po kilku minutach każdy ma swój wynik, a klasa ma o czym rozmawiać.",
    quizzes: quizzes.map(({ card }) => card),
    slug: "/tworz/nauczyciele",
    onStart: fn(),
  },
} satisfies Meta<typeof EditorLandingHero>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoExample: Story = { args: { quizzes: [] } };

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
