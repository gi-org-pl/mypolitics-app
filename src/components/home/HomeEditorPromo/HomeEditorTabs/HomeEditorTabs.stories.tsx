import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { HomeEditorTabs } from "./HomeEditorTabs";
import type { HomeEditorTabsProps } from "./HomeEditorTabs.types";

const ChosenTabs = ({ chosenId, ...props }: HomeEditorTabsProps) => {
  const [id, setId] = useState(chosenId);

  return <HomeEditorTabs {...props} chosenId={id} onChoose={setId} />;
};

const meta = {
  title: "Home/HomeEditorPromo/HomeEditorTabs",
  component: HomeEditorTabs,
  decorators: [
    (Story) => (
      <div className="bg-gi-ash p-4">
        <Story />
      </div>
    ),
  ],
  render: (args) => <ChosenTabs {...args} />,
  args: { chosenId: "commune", onChoose: () => {}, onFocus: () => {} },
} satisfies Meta<typeof HomeEditorTabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
