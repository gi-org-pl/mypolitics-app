import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { EditorLandingModules } from "../EditorLandingModules/EditorLandingModules";
import { EditorLandingStep } from "./EditorLandingStep";

const meta = {
  title: "EditorLanding/EditorLandingStep",
  component: EditorLandingStep,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: {
    number: 3,
    title: "Ułóż stronę wyniku",
    text: "Osie, ranking, kompas albo archetyp: wybierasz moduły, a wynik liczy się sam.",
    children: <EditorLandingModules />,
  },
  render: (args) => (
    <ol>
      <EditorLandingStep {...args} />
    </ol>
  ),
} satisfies Meta<typeof EditorLandingStep>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithNote: Story = {
  args: {
    note: "Sprawdzamy, czy pytania są rzeczowe i nikogo nie obrażają. Zwykle trwa to do 3 dni.",
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
