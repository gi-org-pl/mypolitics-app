import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";

import { QuizOrientations } from "./QuizOrientations";
import {
  createOrientations,
  createQuizOfGroups,
} from "./QuizOrientations.fixtures";

const ideologies = createOrientations("ideology", [
  "Progresywizm",
  "Tradycjonalizm",
  "Wolny rynek",
  "Interwencjonizm",
  "Globalizm",
  "Patriotyzm",
  "Ekologizm",
  "Industrializm",
  "Pacyfizm",
  "Militaryzm",
  "Demokracja bezpośrednia",
  "Technokracja",
  "Anarchizm",
  "Etatyzm",
  "Euroentuzjazm",
  "Eurosceptycyzm",
  "Laickość",
  "Klerykalizm",
]);
const identities = identityQuiz.orientations
  .filter(({ type }) => type === "identity")
  .map((identity, index) => ({
    ...identity,
    color: ideologies[index % ideologies.length].color,
    description: "Opis tego, co oznacza ten wynik.",
  }));
const parties = createOrientations("party", [
  "Koalicja Obywatelska",
  "Nowa Lewica",
  "Zieloni",
  "Polska 2050 Szymona Hołowni",
]);

const meta = {
  title: "Quiz/QuizOrientations",
  component: QuizOrientations,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    survey: createQuizOfGroups({ title: "Wartości", orientations: ideologies }),
    slug: "qt-2025",
    colors: identityQuiz.orientations.map(({ color }) => color),
  },
} satisfies Meta<typeof QuizOrientations>;

export default meta;

type Story = StoryObj<typeof meta>;

export const LongList: Story = {};

export const Groups: Story = {
  args: {
    survey: createQuizOfGroups(
      { title: "", orientations: identities },
      { title: "Partie", orientations: parties },
      { title: "Ideologie", orientations: ideologies },
    ),
  },
};

export const ShortMixedList: Story = {
  args: {
    survey: createQuizOfGroups(
      { title: "Partie", orientations: parties },
      { title: "Ideologie", orientations: ideologies.slice(0, 3) },
    ),
  },
};

// Names of the longest kind quizzes have.
export const LongNames: Story = {
  args: {
    survey: createQuizOfGroups({
      title: "Partie",
      orientations: createOrientations("party", [
        "Komitet Wyborczy Wyborców Bezpartyjni Samorządowcy",
        "Konserwatywno-liberalna demokracja chrześcijańska",
        "Antykonstytucjonalizm",
        "Trzecia Droga: Polska 2050 Szymona Hołowni - PSL",
        "Zieloni",
      ]),
    }),
  },
};

export const NothingToRead: Story = {
  args: {
    survey: createQuizOfGroups({
      title: "Partie",
      orientations: parties.map((party, index) =>
        index === 0 ? party : { ...party, description: undefined },
      ),
    }),
  },
};

export const GroupsOnPhone: Story = {
  ...Groups,
  globals: { viewport: { value: "iphone6" } },
};

export const LongNamesOnPhone: Story = {
  ...LongNames,
  globals: { viewport: { value: "iphone6" } },
};
