import { useState } from "react";

import type { SurveyAnswerEntry } from "@/types/survey";
import { parseAnswerEntries } from "@/utils/survey/debug/parseAnswerEntries";

interface AnswersImport {
  text: string;
  setText: (text: string) => void;
  isInvalid: boolean; // the last load found no answers in the text
  load: () => void;
}

// The pasted answers and their load. A text that holds no answers loads
// nothing and is marked until it changes.
export const useAnswersImport = (
  onLoad: (entries: readonly SurveyAnswerEntry[]) => void,
): AnswersImport => {
  const [text, setText] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);

  return {
    text,
    setText: (nextText) => {
      setText(nextText);
      setIsInvalid(false);
    },
    isInvalid,
    load: () => {
      const entries = parseAnswerEntries(text);

      setIsInvalid(entries === undefined);

      if (entries) onLoad(entries);
    },
  };
};
