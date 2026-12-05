import { QUIZ_LANGUAGES } from "@/constants/quiz-languages";
import type { LanguageFlagProps } from "./LanguageFlag.types";

// The 24 x 16 flag beside a language's name, in a thin grey frame. A
// language without a flag in the table shows its code in the same frame.
// The name beside it says which language it is, so the flag is decoration.
export const LanguageFlag = ({ code }: LanguageFlagProps) => {
  const flag = QUIZ_LANGUAGES[code]?.flag;

  return (
    <span
      aria-hidden="true"
      className="flex h-4 w-6 shrink-0 items-center justify-center overflow-hidden rounded-[3px] border border-gi-light-gray-dark bg-white text-[9px] leading-none font-bold text-gi-primary uppercase"
    >
      {flag ? (
        <img src={flag} alt="" className="size-full object-cover" />
      ) : (
        code
      )}
    </span>
  );
};
