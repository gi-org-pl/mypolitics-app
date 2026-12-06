import type { ResultModuleDraftValue } from "@/types/quiz-draft";

// A text held in every language with the text of one language replaced -
// or taken out when it is empty. Nothing is left when no language has a
// text any more.
export const withModuleText = (
  value: ResultModuleDraftValue | undefined,
  lang: string,
  text: string,
): Record<string, string> | undefined => {
  const others = Object.entries(typeof value === "object" ? value : {}).filter(
    ([each]) => each !== lang,
  );
  const texts = Object.fromEntries(
    text === "" ? others : [...others, [lang, text]],
  );

  return Object.keys(texts).length > 0 ? texts : undefined;
};
