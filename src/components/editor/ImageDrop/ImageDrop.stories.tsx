import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent } from "storybook/test";

import { ImageDrop } from "./ImageDrop";

const BANNER = {
  types: ["image/jpeg", "image/png"],
  maxBytes: 2 * 1024 * 1024,
  width: 1200,
  height: 630,
};

const meta = {
  title: "Editor/ImageDrop",
  component: ImageDrop,
  args: {
    label: "Baner (opcjonalnie)",
    requirements: "JPG lub PNG · 1200 × 630 px · do 2 MB",
    rules: BANNER,
    onFile: fn(),
    onRemove: fn(),
  },
} satisfies Meta<typeof ImageDrop>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Logo: Story = {
  args: {
    label: "Logo (opcjonalnie)",
    shape: "square",
    requirements: "SVG lub PNG · 512 × 512 px",
    rules: { types: ["image/svg+xml", "image/png"], width: 512, height: 512 },
  },
};

export const Filled: Story = {
  args: {
    previewUrl: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#4E8EAC"/><circle cx="600" cy="315" r="160" fill="white"/></svg>')}`,
  },
};

export const WrongSize: Story = {
  args: { readSize: async () => ({ width: 800, height: 600 }) },
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector(
      "input[type=file]",
    ) as HTMLInputElement;

    await userEvent.upload(
      input,
      new File(["png"], "baner.png", { type: "image/png" }),
    );
    input.blur();
  },
};
