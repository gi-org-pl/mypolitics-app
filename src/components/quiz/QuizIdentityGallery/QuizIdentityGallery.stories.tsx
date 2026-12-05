import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { QuizIdentityGallery } from "./QuizIdentityGallery";

const COLORS = identityQuiz.orientations.map(({ color }) => color);
const identities = identityQuiz.orientations.filter(
  ({ type }) => type === "identity",
);

const meta = {
  title: "Quiz/QuizIdentityGallery",
  component: QuizIdentityGallery,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { survey: identityQuiz, slug: "mypolitics", colors: COLORS },
} satisfies Meta<typeof QuizIdentityGallery>;

export default meta;

type Story = StoryObj<typeof meta>;

export const IdentityQuiz: Story = {};

export const MissingAvatar: Story = {
  args: {
    survey: createSurvey({
      orientations: identities
        .slice(0, 4)
        .map(({ imageUrlForms, ...rest }) => ({
          ...rest,
          imageUrl: undefined,
        })),
    }),
  },
};

export const LongName: Story = {
  args: {
    survey: createSurvey({
      orientations: [
        {
          ...identities[0],
          nameForms: {
            feminine: "Konserwatywno-liberalna demokratka chrześcijańska",
            masculine: "Konserwatywno-liberalny demokrata chrześcijański",
          },
        },
        ...identities.slice(1, 4),
      ],
    }),
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
