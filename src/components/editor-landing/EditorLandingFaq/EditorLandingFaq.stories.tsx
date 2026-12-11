import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  EDITOR_LANDING_CREATORS,
  EDITOR_LANDING_TEACHERS,
} from "@/constants/editor-landing";

import { EditorLandingFaq } from "./EditorLandingFaq";

const meta = {
  title: "EditorLanding/EditorLandingFaq",
  component: EditorLandingFaq,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  args: { items: EDITOR_LANDING_TEACHERS.faq },
} satisfies Meta<typeof EditorLandingFaq>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Teachers: Story = {};

export const Creators: Story = {
  args: { items: EDITOR_LANDING_CREATORS.faq },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
