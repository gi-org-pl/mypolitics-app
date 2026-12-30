import type { Meta, StoryObj } from "@storybook/react-vite";

import logoSrc from "@/assets/icons/mypolitics-primary-colour-on-light.svg";
import { FUNDING_MARKS } from "@/constants/funding";

import { QuizShareImage } from "./QuizShareImage";

// The link preview of a quiz at its own size, 1200 x 630. The published file is
// drawn by Satori when the app is built; a browser does not cut texts that are
// too long, as Satori does.
const meta = {
  title: "Share/QuizShareImage",
  component: QuizShareImage,
  parameters: { layout: "fullscreen" },
  args: {
    name: "Test poglądów politycznych",
    description:
      "Odpowiedz na pytania i sprawdź, które partie i idee są ci najbliższe.",
    logoSrc,
    host: "mypolitics.pl",
  },
} satisfies Meta<typeof QuizShareImage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// A quiz that a programme paid for.
export const YouthFund: Story = {
  args: { fundingSets: [FUNDING_MARKS.fm.shortSet] },
};

export const TwoProgrammes: Story = {
  args: {
    fundingSets: [FUNDING_MARKS.fm.shortSet, FUNDING_MARKS.proo.shortSet],
  },
};
