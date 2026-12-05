import type { KeyLists } from "@/types/quiz-draft";

// An entity with its `config` and `copies` replaced by what `change` makes of
// them; every other field stays.
export const applyKeyListsChange = <Item extends KeyLists>(
  item: Item,
  change: (lists: KeyLists) => KeyLists,
): Item => ({
  ...item,
  ...change({ config: item.config, copies: item.copies }),
});
