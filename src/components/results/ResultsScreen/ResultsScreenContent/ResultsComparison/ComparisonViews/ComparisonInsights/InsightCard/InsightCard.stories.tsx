import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import {
  groupDiffer,
  pairAgree,
  people,
  questionsOnly,
} from "../ComparisonInsights.fixtures";
import { InsightCard } from "./InsightCard";

const meta = {
  title: "Results/ResultsComparison/ComparisonViews/InsightCard",
  component: InsightCard,
  args: {
    title: "Tu się zgadzacie",
    side: pairAgree,
    people: people.slice(0, 2),
    footer: "Wszystkie zgodne (17)",
    onFooterClick: fn(),
  },
} satisfies Meta<typeof InsightCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const PairAgree: Story = {};

export const GroupDiffer: Story = {
  args: {
    title: "Tu najbardziej się różnicie",
    side: groupDiffer,
    people,
    footer: "Wszystkie różnice (58)",
  },
};

// An orientation that answered less than 80% of the quiz.
export const QuestionsOnly: Story = {
  args: { side: questionsOnly },
};
