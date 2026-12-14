import {
  API_EDITOR_KEY_PATTERN,
  API_EDITOR_KEYS_MAX_ENTRIES,
  API_EDITOR_TEXT_MAX_LENGTH,
} from "@/constants/draft-store";
import type { KeyLists } from "@/types/quiz-draft";
import type {
  ApiConfigEntry,
  ApiCopyEntry,
  TranslatableText,
} from "@/types/survey-publish";

import { toApiLanguage } from "./toApiLanguage";

const NOT_BLANK_PATTERN = /\S/;

interface Covered {
  config?: readonly string[]; // keys sent in fields of their own
  copies?: readonly string[];
}

const isCovered = (key: string, covered: readonly string[] = []) =>
  covered.some((each) =>
    each.endsWith(".*") ? key.startsWith(each.slice(0, -1)) : key === each,
  );

const isSendableText = (value: string) =>
  NOT_BLANK_PATTERN.test(value) && value.length <= API_EDITOR_TEXT_MAX_LENGTH;

// The keys of an item that the API has no field of their own for, as the
// API's `config` and `copies` lists: every setting, and every text by key in
// the API's languages, in the draft's order. A key in a field of its own
// (`covered`) is left out, and so is what the API would refuse - a key of
// other characters, an empty or too long text, an entry past the limit.
export const toEditorKeys = (
  { config, copies }: KeyLists,
  covered: Covered = {},
): { config: ApiConfigEntry[]; copies: ApiCopyEntry[] } => {
  const sendable = ({ key }: { key: string }, keys?: readonly string[]) =>
    API_EDITOR_KEY_PATTERN.test(key) && !isCovered(key, keys);
  const texts = new Map<string, TranslatableText>();

  for (const copy of copies) {
    const lang = toApiLanguage(copy.lang);

    if (!sendable(copy, covered.copies) || lang === undefined) continue;
    if (!isSendableText(copy.value)) continue;
    texts.set(copy.key, { ...texts.get(copy.key), [lang]: copy.value });
  }

  return {
    config: config
      .filter((pair) => sendable(pair, covered.config))
      .filter(({ value }) =>
        typeof value === "string"
          ? isSendableText(value)
          : typeof value === "boolean" || Number.isFinite(value),
      )
      .map(({ key, value }) => ({ key, value }))
      .slice(0, API_EDITOR_KEYS_MAX_ENTRIES),
    copies: [...texts]
      .map(([key, value]) => ({ key, value }))
      .slice(0, API_EDITOR_KEYS_MAX_ENTRIES),
  };
};
