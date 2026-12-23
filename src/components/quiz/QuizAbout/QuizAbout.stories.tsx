import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import giLogo from "@/assets/icons/gi-short-on-light.svg";

import { QuizAbout } from "./QuizAbout";

const GI = {
  id: "gi",
  name: "Fundacja Generacja Innowacja",
  imageUrl: giLogo,
  description: "Twórcy myPolitics",
};
// Placeholders, named as such: no real person or organisation.
const WITHOUT_PICTURE = {
  id: "without-picture",
  name: "Autor bez zdjęcia",
  description: "Drugi autor quizu",
};
const NAME_ONLY = {
  id: "name-only",
  name: "Autor z dłuższą nazwą, która zajmuje więcej niż jeden wiersz",
};

const meta = {
  title: "Quiz/QuizAbout",
  component: QuizAbout,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    survey: {
      name: "Quiz Tożsamościowy",
      description:
        "Odkryj swoje poglądy i sprawdź, z kim Ci po drodze. Ponad sto pytań o państwo, gospodarkę i społeczeństwo pokaże, które ideologie są Ci najbliższe i gdzie leżysz na osiach politycznych. Na końcu zobaczysz, skąd wziął się wynik i czym różni się od wyników innych.",
      authors: [GI],
    },
  },
} satisfies Meta<typeof QuizAbout>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const ThreeAuthors: Story = {
  args: {
    survey: { ...meta.args.survey, authors: [GI, WITHOUT_PICTURE, NAME_ONLY] },
  },
};

export const AuthorsAlone: Story = {
  args: {
    survey: {
      name: meta.args.survey.name,
      authors: [GI, WITHOUT_PICTURE, NAME_ONLY],
    },
  },
};

export const DescriptionAlone: Story = {
  args: { survey: { ...meta.args.survey, authors: [] } },
};

export const OneLineDescription: Story = {
  args: {
    survey: {
      ...meta.args.survey,
      description: "Sprawdź, z kim Ci po drodze.",
    },
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
