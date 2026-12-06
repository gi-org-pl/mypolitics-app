import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import type { Preview } from "@storybook/react-vite";
import type React from "react";

import "../src/index.css";

import { messages as enDebugMessages } from "../src/locales/en/debug";
import { messages as enMessages } from "../src/locales/en/messages";
import { messages as plDebugMessages } from "../src/locales/pl/debug";
import { messages as plMessages } from "../src/locales/pl/messages";

// The debug tools have a catalogue of their own, which the app loads with
// them (`loadDebugMessages`); their stories need it from the start.
i18n.load({ en: enMessages, pl: plMessages });
i18n.load({ en: enDebugMessages, pl: plDebugMessages });
i18n.activate("pl");

const withI18n = (Story: React.ComponentType): React.ReactElement => (
  <I18nProvider i18n={i18n}>
    <Story />
  </I18nProvider>
);

const preview: Preview = {
  decorators: [withI18n],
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
