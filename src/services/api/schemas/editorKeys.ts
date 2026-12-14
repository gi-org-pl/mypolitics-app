import { z } from "zod";

const NOT_BLANK_PATTERN = /\S/;

const key = z.string().regex(NOT_BLANK_PATTERN);

// A setting of an item that the API keeps for the editor without knowing its
// key (`config`): a key and a text, a number or a mark.
export const editorConfigEntrySchema = z.object({
  key,
  value: z.union([z.string(), z.number(), z.boolean()]),
});

// A text of such an item (`copies`): a key and the text in the language the
// quiz was asked for.
export const editorCopyEntrySchema = z.object({
  key,
  value: z.string(),
});

// The two lists, read pair by pair later, so that one bad pair never costs
// the item the others. An API without them sends neither.
export const editorKeysResponseShape = {
  config: z.array(z.unknown()).optional().catch(undefined),
  copies: z.array(z.unknown()).optional().catch(undefined),
};
