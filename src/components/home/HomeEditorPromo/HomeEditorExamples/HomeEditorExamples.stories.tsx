import type { Meta, StoryObj } from "@storybook/react-vite";

import { HomeEditorExamples } from "./HomeEditorExamples";

const meta = {
  title: "Home/HomeEditorPromo/HomeEditorExamples",
  component: HomeEditorExamples,
  decorators: [
    (Story) => (
      <div className="bg-gi-ash p-4">
        <div className="overflow-hidden rounded-3xl bg-white shadow-lg">
          <Story />
        </div>
      </div>
    ),
  ],
  args: { isPlaying: true, onStoryEnd: () => {} },
} satisfies Meta<typeof HomeEditorExamples>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Commune: Story = { args: { id: "commune" } };

export const Class: Story = { args: { id: "class" } };

export const Team: Story = { args: { id: "team" } };

export const Friends: Story = { args: { id: "friends" } };
