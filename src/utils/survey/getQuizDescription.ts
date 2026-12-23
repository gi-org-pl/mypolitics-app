import type { Survey } from "@/types/survey";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

// The description of a quiz; nothing when it has none or when it only
// repeats the quiz's name.
export const getQuizDescription = ({
  name,
  description,
}: Pick<Survey, "name" | "description">): string | undefined => {
  const text = toTrimmedText(description);

  return text === toTrimmedText(name) ? undefined : text;
};
