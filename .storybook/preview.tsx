import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import type { Preview } from "@storybook/react-vite";
import type React from "react";

import "../src/index.css";

import { messages as enMessages } from "../src/locales/en/messages";
import { messages as plMessages } from "../src/locales/pl/messages";
import { useMotionAttribute } from "../src/utils/motion/useMotionAttribute";

i18n.load({ en: enMessages, pl: plMessages });
i18n.activate("pl");

const withI18n = (Story: React.ComponentType): React.ReactElement => (
  <I18nProvider i18n={i18n}>
    <Story />
  </I18nProvider>
);

// The root element carries the state of movement, as in the app.
const withMotion = (Story: React.ComponentType): React.ReactElement => {
  useMotionAttribute();

  return <Story />;
};

const preview: Preview = {
  decorators: [withI18n, withMotion],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      test: "todo",
    },
  },
};

export default preview;
