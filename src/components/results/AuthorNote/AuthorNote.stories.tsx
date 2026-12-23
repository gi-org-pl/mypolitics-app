import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuizVoiceContext } from "@/utils/module-scene/quizVoiceContext";

import { AuthorNote } from "./AuthorNote";

const meta = {
  title: "Results/AuthorNote",
  component: AuthorNote,
  args: { text: "Ranking wartości najbliższych Twoim odpowiedziom." },
} satisfies Meta<typeof AuthorNote>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Short: Story = {};

// Long words are folded, and unfolded on a press.
export const Long: Story = {
  args: {
    text: "Pytania ułożyliśmy z osobami, które na co dzień pracują w urzędach gmin.\n\nNajpierw sprawdzamy podstawy, potem przepisy, z którymi mało kto styka się poza urzędem. Jeśli wynik zaskakuje, przeczytaj wyjaśnienia przy pytaniach: przy każdym podaliśmy artykuł ustawy, z której pochodzi odpowiedź, i datę jej ostatniej zmiany.",
  },
};

export const NamedAuthor: Story = {
  render: (args) => (
    <QuizVoiceContext value={{ name: "Miasto dla ludzi" }}>
      <AuthorNote {...args} />
    </QuizVoiceContext>
  ),
};
