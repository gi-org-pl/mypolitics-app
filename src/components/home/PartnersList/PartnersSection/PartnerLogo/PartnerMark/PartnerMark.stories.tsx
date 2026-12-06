import type { Meta, StoryObj } from "@storybook/react-vite";

import mlodeKresyLogo from "@/assets/images/partners/mlode-kresy.png?no-inline";
import onetLogo from "@/assets/images/partners/onet.svg?no-inline";

import { PartnerMark } from "./PartnerMark";

const meta = {
  title: "Home/PartnersList/PartnerMark",
  component: PartnerMark,
  args: { partner: { title: "Onet", logoUrl: onetLogo } },
} satisfies Meta<typeof PartnerMark>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Logo: Story = {};

export const SquareMark: Story = {
  args: {
    partner: { title: "Młode Kresy", logoUrl: mlodeKresyLogo, isSquare: true },
  },
};

export const Name: Story = {
  args: { partner: { title: "Uwaga! Naukowy Bełkot" } },
};
