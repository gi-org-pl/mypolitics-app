import type {
  ResultModuleDraft,
  ResultModuleDraftValue,
} from "@/types/quiz-draft";

// The value a module holds under a key, as saved; none when it leaves the
// key out.
export const findModuleValue = (
  module: Pick<ResultModuleDraft, "values">,
  key: string,
): ResultModuleDraftValue | undefined =>
  module.values.find((pair) => pair.key === key)?.value;
