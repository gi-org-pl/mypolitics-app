import type { Meta, StoryObj } from "@storybook/react-vite";

import { AdminQuizPeople } from "./AdminQuizPeople";

const meta = {
  title: "Admin/AdminQuizList/AdminQuizPeople",
  component: AdminQuizPeople,
  decorators: [
    (Story) => (
      <div className="w-44 max-w-full text-[13px] leading-4.5 text-gi-dark-gray">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AdminQuizPeople>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Sender: Story = {
  args: { names: ["Aleksander Brzęczyszczykiewicz"], isSender: true },
};

export const OneAuthor: Story = { args: { names: ["Alicja Nowak"] } };

export const FourAuthors: Story = {
  args: {
    names: [
      "Alicja Nowak",
      "Jan Lis",
      "Fundacja Zielone Miasto",
      "Aleksander Brzęczyszczykiewicz",
    ],
  },
};
