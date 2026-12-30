import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { RESEARCH_PROBE_TAG } from "@/constants/research-probe";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { SurveyProbeOffer } from "./SurveyProbeOffer";

const meta = {
  title: "Survey/SurveyProbeOffer",
  component: SurveyProbeOffer,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    survey: createProbeSurvey(),
    onTake: fn(),
    onPass: fn(),
  },
} satisfies Meta<typeof SurveyProbeOffer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Funded: Story = {
  args: {
    survey: createProbeSurvey({
      name: "Wyraź opinię na temat stanu demokracji w Polsce",
      description: 'Współtwórz z nami badanie "Demokracja Młodych 2027".',
      averageFinishTime: 2,
      tags: [RESEARCH_PROBE_TAG, "funding-fm"],
      questions: Array.from({ length: 10 }, (_, index) =>
        createSurveyQuestion(`p${index + 1}`, ["Tak", "Nie"]),
      ),
    }),
  },
};

export const LongTexts: Story = {
  args: {
    survey: createProbeSurvey({
      name: "Przykładowe badanie o sąsiedztwie, wspólnych miejscach i współodpowiedzialności",
      description:
        "Sprawdzamy, jak ludzie widzą swoją okolicę, czy czują, że mają na nią wpływ, i co zachęca ich do działania razem z innymi. Pytamy o codzienne sprawy: miejsca spotkań, pomoc sąsiedzką i to, komu ufamy, gdy coś w okolicy nie działa.",
      averageFinishTime: 12,
    }),
  },
};

export const NoDescription: Story = {
  args: {
    survey: createProbeSurvey({
      description: undefined,
      averageFinishTime: undefined,
    }),
  },
};
