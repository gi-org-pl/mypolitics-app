import {
  editorConfigEntrySchema,
  editorCopyEntrySchema,
} from "@/services/api/schemas/editorKeys";
import { parseItems } from "@/utils/zod/parseItems";

const NOT_BLANK_PATTERN = /\S/;

export interface EditorKeys {
  text: (key: string) => string | undefined; // a text that is not blank
  setting: (key: string) => string | number | boolean | undefined;
  mark: (key: string) => boolean; // a setting that is `true`
}

// The `config` and `copies` lists of an item as the API sends them, read by
// key. The first pair of a key counts. An item of an API without the lists
// has no keys.
export const readEditorKeys = (item: {
  config?: unknown[];
  copies?: unknown[];
}): EditorKeys => {
  const config = parseItems(item.config, editorConfigEntrySchema);
  const copies = parseItems(item.copies, editorCopyEntrySchema);
  const setting = (key: string) =>
    config.find((pair) => pair.key === key)?.value;

  return {
    text: (key) => {
      const value = copies.find((copy) => copy.key === key)?.value.trim();

      return value !== undefined && NOT_BLANK_PATTERN.test(value)
        ? value
        : undefined;
    },
    setting,
    mark: (key) => setting(key) === true,
  };
};
