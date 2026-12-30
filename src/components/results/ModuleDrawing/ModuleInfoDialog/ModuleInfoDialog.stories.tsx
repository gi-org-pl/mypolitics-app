import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn, screen, userEvent } from "storybook/test";

import type { ResolvedModule } from "@/types/results";
import {
  ARCHETYPE_SOURCE,
  OTHER_ARCHETYPE_SOURCE,
  UNANSWERED_ARCHETYPE_SOURCE,
} from "@/utils/module-scene/archetypeSource.fixtures";
import {
  AXIS_SOURCE,
  OTHER_AXIS_SOURCE,
  UNANSWERED_AXIS_SOURCE,
} from "@/utils/module-scene/axisSource.fixtures";
import {
  COMPASS_SOURCE,
  OTHER_COMPASS_SOURCE,
  SOURCE_COMPASS,
} from "@/utils/module-scene/compassSource.fixtures";
import {
  MULTI_AXIS_SOURCE,
  OTHER_MULTI_AXIS_SOURCE,
  SOURCE_MANY_AXES,
  SOURCE_MULTI_AXIS,
  SOURCE_ONE_GROUP,
} from "@/utils/module-scene/multiAxisSource.fixtures";
import { QuizVoiceContext } from "@/utils/module-scene/quizVoiceContext";
import {
  OTHER_RANKING_SOURCE,
  RANKING_SOURCE,
  UNANSWERED_RANKING_SOURCE,
} from "@/utils/module-scene/rankingSource.fixtures";
import {
  type ResultSource,
  ResultSourceContext,
} from "@/utils/module-scene/resultSourceContext";
import {
  MANY_TRAITS,
  SCENE_ARCHETYPE,
  SCENE_AVATAR_ARCHETYPE,
  SCENE_AVATAR_AXIS,
  SCENE_AVATAR_SINGLE_AXIS,
  SCENE_AXIS,
  SCENE_CATEGORY_RANKING,
  SCENE_COMPASS,
  SCENE_LOW_ARCHETYPE,
  SCENE_RANKING,
  SCENE_SINGLE_AXIS,
  SCENE_TRAITS,
  SCENE_WEAK_ARCHETYPE,
} from "@/utils/module-scene/sceneModules.fixtures";
import {
  OTHER_SOURCE,
  SCENE_SOURCE,
  UNANSWERED_SOURCE,
} from "@/utils/module-scene/sceneSource.fixtures";
import { ModuleInfoDialog } from "./ModuleInfoDialog";

// What the authors of the quizzes write about their modules.
const DESCRIPTIONS = {
  compass:
    "Kompas pokazuje, czy bliżej Ci do miasta dla pieszych, czy dla kierowców - i jak wysoko ma ono rosnąć.",
  short: "Dwa pytania o miasto, jedna mapa.",
  axis: "Oś pokazuje, czy Twoje poglądy są bliższe Federalizmowi, czy Eurosceptycyzmowi.",
  characters:
    "Każdy ma w sobie coś z obu postaci. Zobacz, która częściej odpowiada za Ciebie.",
  archetype:
    "Trzy postacie, które spotkasz w każdym mieście. Wybieramy tę, z którą masz najwięcej wspólnych odpowiedzi.",
  ranking:
    "Pięć grup, które codziennie mijają się w drodze do pracy. Na górze ta, z którą zgadzasz się najczęściej.",
  singleAxis:
    "Im dłuższy pasek, tym więcej miejsca dla drzew, parków i łąk w Twoim mieście.",
  cyclist: "Sprawdzamy, ile spraw w mieście da się załatwić Twoim rowerem.",
  traits:
    "Cecha to wyróżnienie za konsekwencję. Najczęściej zdobywa się jedną albo dwie.",
  multiAxis:
    "Trzy sprawy, o które miasta spierają się najczęściej: transport, zieleń i zabudowa.",
  long: "Pytania ułożyliśmy po spacerach z osobami z siedmiu dzielnic. Każde dotyczy sprawy, o której naprawdę rozmawia się na osiedlu: parkingu, drzew, nowego bloku za oknem.\n\nNie ma tu dobrych ani złych wyników. Dwie osoby z tej samej ulicy mogą dostać zupełnie inny wynik, bo inaczej poruszają się po mieście.\n\nJeśli wynik zaskakuje, zajrzyj do wyjaśnień przy pytaniach: przy każdym piszemy, skąd się wzięło.",
};

const describeModule = (
  module: ResolvedModule,
  description?: string,
): ResolvedModule => ({ ...module, description });

// The dialog over the result the module was counted from.
const renderOver =
  (source: ResultSource): Story["render"] =>
  (args) => (
    <ResultSourceContext value={source}>
      <ModuleInfoDialog {...args} />
    </ResultSourceContext>
  );

const meta = {
  title: "Results/ModuleInfoDialog",
  component: ModuleInfoDialog,
  args: {
    module: describeModule(SOURCE_COMPASS, DESCRIPTIONS.compass),
    isOpen: true,
    onClose: fn(),
  },
} satisfies Meta<typeof ModuleInfoDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Compass: Story = { render: renderOver(COMPASS_SOURCE) };

// One category of questions: its arrow and its answers alone.
export const CompassCategory: Story = {
  ...Compass,
  play: async () => {
    await userEvent.click(
      await screen.findByRole("button", { name: "Transport" }),
    );
  },
};

// Somebody else's result shows the way of the point, never the answers.
export const CompassOfSomebodyElse: Story = {
  render: renderOver(OTHER_COMPASS_SOURCE),
};

// The place alone: nobody knows which answers led to it.
export const CompassWithoutAnswers: Story = {
  args: { module: describeModule(SCENE_COMPASS, DESCRIPTIONS.compass) },
};

export const CompassShortDescription: Story = {
  ...Compass,
  args: { module: describeModule(SOURCE_COMPASS, DESCRIPTIONS.short) },
};

export const CompassLongDescription: Story = {
  ...Compass,
  args: { module: describeModule(SOURCE_COMPASS, DESCRIPTIONS.long) },
};

// On the results of a quiz the words are its author's, under their name.
export const CompassNamedAuthor: Story = {
  render: (args) => (
    <ResultSourceContext value={COMPASS_SOURCE}>
      <QuizVoiceContext value={{ name: "Miasto dla ludzi" }}>
        <ModuleInfoDialog {...args} />
      </QuizVoiceContext>
    </ResultSourceContext>
  ),
};

export const CompassWithoutDescription: Story = {
  ...Compass,
  args: { module: describeModule(SOURCE_COMPASS) },
};

export const DoubleAxis: Story = {
  args: { module: describeModule(SCENE_AXIS, DESCRIPTIONS.axis) },
  render: renderOver(AXIS_SOURCE),
};

// The answers for the side that has less, picked by hand.
export const DoubleAxisOtherSide: Story = {
  ...DoubleAxis,
  play: async () => {
    await userEvent.click(
      await screen.findByRole("button", { name: "Eurosceptycyzm" }),
    );
  },
};

// Each side has its own percent, and the two need not add up to 100.
export const DoubleAxisSeparate: Story = {
  ...DoubleAxis,
  args: {
    module: describeModule({ ...SCENE_AXIS, axisScale: "separate" }),
  },
};

export const DoubleAxisOfSomebodyElse: Story = {
  ...DoubleAxis,
  render: renderOver(OTHER_AXIS_SOURCE),
};

export const DoubleAxisWithoutAnswers: Story = {
  ...DoubleAxis,
  render: renderOver(UNANSWERED_AXIS_SOURCE),
};

// The poles of an axis can be drawn avatars as well as icons. Nobody's
// result, as on the canvas of the editor: the rule alone.
export const DoubleAxisAvatars: Story = {
  args: { module: describeModule(SCENE_AVATAR_AXIS, DESCRIPTIONS.characters) },
};

export const DoubleAxisLongDescription: Story = {
  args: { module: describeModule(SCENE_AVATAR_AXIS, DESCRIPTIONS.long) },
};

export const DoubleAxisWithoutDescription: Story = {
  args: { module: describeModule(SCENE_AXIS) },
};

export const Archetype: Story = {
  args: { module: describeModule(SCENE_ARCHETYPE, DESCRIPTIONS.archetype) },
  render: renderOver(ARCHETYPE_SOURCE),
};

// A character further down, picked by hand: named, though it is no match.
export const ArchetypeOther: Story = {
  ...Archetype,
  play: async () => {
    await userEvent.click(
      await screen.findByRole("button", { name: "Kierowca z zasady" }),
    );
  },
};

export const ArchetypeOfSomebodyElse: Story = {
  ...Archetype,
  render: renderOver(OTHER_ARCHETYPE_SOURCE),
};

export const ArchetypeWithoutAnswers: Story = {
  ...Archetype,
  render: renderOver(UNANSWERED_ARCHETYPE_SOURCE),
};

export const ArchetypeAvatar: Story = {
  args: { module: describeModule(SCENE_AVATAR_ARCHETYPE, DESCRIPTIONS.long) },
};

export const ArchetypeWeakMatch: Story = {
  args: { module: describeModule(SCENE_WEAK_ARCHETYPE) },
};

export const ArchetypeWithoutMatch: Story = {
  args: { module: describeModule(SCENE_LOW_ARCHETYPE) },
};

export const HorizontalBar: Story = {
  args: { module: describeModule(SCENE_RANKING, DESCRIPTIONS.ranking) },
  render: renderOver(RANKING_SOURCE),
};

// A result below the first rows takes the last of them.
export const HorizontalBarLast: Story = {
  ...HorizontalBar,
  play: async () => {
    await userEvent.click(
      await screen.findByRole("button", { name: "Turyści" }),
    );
  },
};

export const HorizontalBarOfSomebodyElse: Story = {
  ...HorizontalBar,
  render: renderOver(OTHER_RANKING_SOURCE),
};

export const HorizontalBarWithoutAnswers: Story = {
  ...HorizontalBar,
  render: renderOver(UNANSWERED_RANKING_SOURCE),
};

export const HorizontalBarCategories: Story = {
  args: { module: describeModule(SCENE_CATEGORY_RANKING, DESCRIPTIONS.long) },
  render: renderOver(RANKING_SOURCE),
};

// Parties linked to an identity have no percents: there is nothing to play
// with, so the module is explained in words.
export const HorizontalBarWithoutValues: Story = {
  args: {
    module: describeModule(
      {
        ...SCENE_RANKING,
        entries: SCENE_RANKING.entries.map((entry) => ({
          ...entry,
          value: undefined,
        })),
      },
      DESCRIPTIONS.ranking,
    ),
  },
};

export const SingleAxis: Story = {
  args: { module: describeModule(SCENE_SINGLE_AXIS, DESCRIPTIONS.singleAxis) },
  render: renderOver(AXIS_SOURCE),
};

export const SingleAxisOfSomebodyElse: Story = {
  ...SingleAxis,
  render: renderOver(OTHER_AXIS_SOURCE),
};

export const SingleAxisWithoutAnswers: Story = {
  ...SingleAxis,
  render: renderOver(UNANSWERED_AXIS_SOURCE),
};

export const SingleAxisAvatar: Story = {
  args: {
    module: describeModule(SCENE_AVATAR_SINGLE_AXIS, DESCRIPTIONS.cyclist),
  },
};

export const Traits: Story = {
  args: { module: describeModule(SCENE_TRAITS, DESCRIPTIONS.traits) },
  render: renderOver(SCENE_SOURCE),
};

// A trait the person does not have, with the answers that keep it away.
export const TraitsMissing: Story = {
  ...Traits,
  play: async () => {
    await userEvent.click(
      await screen.findByRole("button", { name: /^Bywalec rynku/ }),
    );
  },
};

export const TraitsMany: Story = {
  args: { module: describeModule(MANY_TRAITS) },
  render: renderOver(SCENE_SOURCE),
};

// Of somebody else's result the points are shown, and no answer.
export const TraitsOfSomebodyElse: Story = {
  ...Traits,
  render: renderOver(OTHER_SOURCE),
};

export const TraitsWithoutAnswers: Story = {
  ...Traits,
  render: renderOver(UNANSWERED_SOURCE),
};

// Nobody's result, as on the canvas of the editor: the rule alone.
export const TraitsNoneEarned: Story = {
  args: {
    module: describeModule(
      { ...SCENE_TRAITS, earnedIds: [] },
      DESCRIPTIONS.long,
    ),
  },
};

export const MultiAxis: Story = {
  args: { module: describeModule(SOURCE_MULTI_AXIS, DESCRIPTIONS.multiAxis) },
  render: renderOver(MULTI_AXIS_SOURCE),
};

// The axes of a module with one group have no titles, only their sides.
export const MultiAxisOneGroup: Story = {
  args: { module: describeModule(SOURCE_ONE_GROUP) },
  render: renderOver(MULTI_AXIS_SOURCE),
};

// More axes than a phone shows at once, with one far in the row picked.
export const MultiAxisMany: Story = {
  args: { module: describeModule(SOURCE_MANY_AXES, DESCRIPTIONS.multiAxis) },
  render: renderOver(MULTI_AXIS_SOURCE),
  play: async () => {
    await userEvent.click(
      await screen.findByRole("button", { name: "Kamienice / Wieżowce" }),
    );
  },
};

export const MultiAxisOfSomebodyElse: Story = {
  ...MultiAxis,
  render: renderOver(OTHER_MULTI_AXIS_SOURCE),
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
