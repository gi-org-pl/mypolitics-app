import type { I18n } from "@lingui/core";

// The texts of the debug tools, in every language, added to the catalogues
// the app already has. They are a catalogue of their own
// (`src/locales/{locale}/debug`), loaded with the tools: the first load of
// every page carries neither the tools nor their texts.
export const loadDebugMessages = async (i18n: I18n): Promise<void> => {
  const [{ messages: en }, { messages: pl }] = await Promise.all([
    import("@/locales/en/debug"),
    import("@/locales/pl/debug"),
  ]);

  i18n.load({ en, pl });
};
