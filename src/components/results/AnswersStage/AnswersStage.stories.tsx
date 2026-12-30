import type { Meta, StoryObj } from "@storybook/react-vite";

import { AnswersStage } from "./AnswersStage";

const meta = {
  title: "Results/AnswersStage",
  component: AnswersStage,
  args: {
    toy: (
      <div className="mx-auto size-40 rounded-full border-8 border-gi-primary/20" />
    ),
    picked: "bike",
    verdict: "Masz tę cechę",
    rule: "Cecha wymaga kompletu punktów w każdym pytaniu. Masz go w 2 z 2 pytaniach.",
    groups: [
      {
        id: "full",
        title: "Z kompletem punktów",
        items: [
          {
            id: "winter",
            thesis: "Rowerem jeżdżę także zimą.",
            answer: "Zdecydowanie za",
            kind: "strongly-agree",
            effect: "1 z 1 pkt",
          },
          {
            id: "commute",
            thesis:
              "Kto dojeżdża do pracy rowerem, powinien dostawać za to dodatkowy dzień wolny w roku.",
            answer: "Zdecydowanie za",
            kind: "strongly-agree",
            effect: "1 z 1 pkt",
          },
        ],
      },
    ],
    listRef: null,
    play: { tosses: [], isSettled: true },
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-208 p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AnswersStage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithAnswers: Story = {};

export const WithoutAnswers: Story = {
  args: { groups: [] },
};

export const Skipped: Story = {
  args: {
    verdict: "Nie masz tej cechy",
    groups: [
      {
        id: "short",
        title: "Bez kompletu punktów",
        items: [
          {
            id: "two-cars",
            thesis: "Rodzina potrzebuje dwóch aut.",
            effect: "0 z 1 pkt",
            note: "Komplet daje: Zdecydowanie za",
          },
        ],
      },
    ],
  },
};
