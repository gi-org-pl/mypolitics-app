import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";

import type { ResolvedModule } from "@/types/results";
import { QuizVoiceContext } from "@/utils/module-scene/quizVoiceContext";
import {
  SCENE_ARCHETYPE,
  SCENE_AVATAR_ARCHETYPE,
  SCENE_AVATAR_AXIS,
  SCENE_AVATAR_SINGLE_AXIS,
  SCENE_AXIS,
  SCENE_CATEGORY_RANKING,
  SCENE_COMPASS,
  SCENE_LOW_ARCHETYPE,
  SCENE_MULTI_AXIS,
  SCENE_ONE_GROUP,
  SCENE_RANKING,
  SCENE_SINGLE_AXIS,
  SCENE_TRAITS,
} from "@/utils/module-scene/sceneModules.fixtures";
import { ModuleInfoDialog } from "./ModuleInfoDialog";

const SHORT = "Ranking wartości najbliższych Twoim odpowiedziom.";
const LONG =
  "Wynik quizu prezentowany jest na osi pomiędzy początkującym samorządowcem a ekspertem. Każde pytanie dotyczy jednej z ustaw samorządowych.\n\nPytania ułożyliśmy z osobami, które na co dzień pracują w urzędach gmin. Najpierw sprawdzamy podstawy, potem przepisy, z którymi mało kto styka się poza urzędem.\n\nJeśli wynik zaskakuje, przeczytaj wyjaśnienia przy pytaniach: przy każdym podaliśmy artykuł ustawy.";

const TYPICAL =
  "Oś pokazuje, czy Twoje poglądy są bliższe Federalizmowi, czy Eurosceptycyzmowi.";

const describeModule = (
  module: ResolvedModule,
  description?: string,
): ResolvedModule => ({ ...module, description });

const meta = {
  title: "Results/ModuleInfoDialog",
  component: ModuleInfoDialog,
  args: {
    module: describeModule(SCENE_COMPASS, TYPICAL),
    isOpen: true,
    onClose: fn(),
  },
} satisfies Meta<typeof ModuleInfoDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Compass: Story = {};

export const CompassShortDescription: Story = {
  args: { module: describeModule(SCENE_COMPASS, SHORT) },
};

export const CompassLongDescription: Story = {
  args: { module: describeModule(SCENE_COMPASS, LONG) },
};

// On the results of a quiz the words are its author's, under their name.
export const CompassNamedAuthor: Story = {
  render: (args) => (
    <QuizVoiceContext value={{ name: "Miasto dla ludzi" }}>
      <ModuleInfoDialog {...args} />
    </QuizVoiceContext>
  ),
};

export const CompassWithoutDescription: Story = {
  args: { module: describeModule(SCENE_COMPASS) },
};

export const DoubleAxis: Story = {
  args: { module: describeModule(SCENE_AXIS, TYPICAL) },
};

// The poles of an axis can be drawn avatars as well as icons.
export const DoubleAxisAvatars: Story = {
  args: { module: describeModule(SCENE_AVATAR_AXIS, SHORT) },
};

export const DoubleAxisLongDescription: Story = {
  args: { module: describeModule(SCENE_AXIS, LONG) },
};

export const DoubleAxisWithoutDescription: Story = {
  args: { module: describeModule(SCENE_AXIS) },
};

export const Archetype: Story = {
  args: { module: describeModule(SCENE_ARCHETYPE, TYPICAL) },
};

export const ArchetypeAvatar: Story = {
  args: { module: describeModule(SCENE_AVATAR_ARCHETYPE, LONG) },
};

export const ArchetypeWithoutMatch: Story = {
  args: { module: describeModule(SCENE_LOW_ARCHETYPE) },
};

export const HorizontalBar: Story = {
  args: { module: describeModule(SCENE_RANKING, SHORT) },
};

export const HorizontalBarCategories: Story = {
  args: { module: describeModule(SCENE_CATEGORY_RANKING, LONG) },
};

// A selection that left nobody to rank is played with sample results.
export const HorizontalBarEmpty: Story = {
  args: { module: describeModule({ ...SCENE_RANKING, entries: [] }) },
};

export const SingleAxis: Story = {
  args: { module: describeModule(SCENE_SINGLE_AXIS, SHORT) },
};

export const SingleAxisAvatar: Story = {
  args: { module: describeModule(SCENE_AVATAR_SINGLE_AXIS, TYPICAL) },
};

export const Traits: Story = {
  args: { module: describeModule(SCENE_TRAITS, SHORT) },
};

// With no trait of the person the scene is about the first of the quiz.
export const TraitsNoneEarned: Story = {
  args: { module: describeModule({ ...SCENE_TRAITS, earnedIds: [] }, LONG) },
};

export const MultiAxis: Story = {
  args: { module: describeModule(SCENE_MULTI_AXIS, SHORT) },
};

// The axes of a module with one group have no titles, only their sides.
export const MultiAxisOneGroup: Story = {
  args: { module: describeModule(SCENE_ONE_GROUP) },
};

// Opened from a button and closed again, as a reader does it.
export const Opened: Story = {
  args: { isOpen: false },
  render: function OpenedStory(args) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <button type="button" onClick={() => setIsOpen(true)}>
          Informacje
        </button>
        <ModuleInfoDialog
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        />
      </>
    );
  },
};
