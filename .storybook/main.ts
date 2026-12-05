import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-docs",
    "@storybook/addon-onboarding",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
  ],
  // The dev site publishes this build under /storybook/ and is not for search
  // engines, so both the manager and the story frame ask not to be indexed.
  managerHead: (head) =>
    `${head}\n<meta name="robots" content="noindex, nofollow" />`,
  previewHead: (head) =>
    `${head}\n<meta name="robots" content="noindex, nofollow" />`,
  framework: {
    name: "@storybook/react-vite",
    options: {
      builder: {
        viteConfigPath: "vite-storybook.config.ts",
      },
    },
  },
};
export default config;
