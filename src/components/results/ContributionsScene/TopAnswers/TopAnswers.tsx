import { useLingui } from "@lingui/react/macro";

import type {
  ResolvedNolanContributions,
  ResolvedTopAnswers,
} from "@/types/results";

import { TopAnswersGroup } from "./TopAnswersGroup/TopAnswersGroup";

interface TopAnswersProps {
  contributions: ResolvedNolanContributions;
  horizontalName: string;
  verticalName: string;
}

// The answers that moved the taker most, one group for each axis that any
// answer moved; side by side where there is room.
export const TopAnswers = ({
  contributions: { arrows, horizontal, vertical },
  horizontalName,
  verticalName,
}: TopAnswersProps) => {
  const { t } = useLingui();
  const axes: ["horizontal" | "vertical", string, ResolvedTopAnswers][] = [
    ["horizontal", horizontalName, horizontal],
    ["vertical", verticalName, vertical],
  ];
  const shown = axes.filter(([, , top]) => top.answers.length > 0);

  if (shown.length === 0) return null;

  return (
    <>
      <hr className="-mx-[23px] border-gi-ash" />
      <h3 className="text-base leading-5 font-bold text-gi-primary">
        {t`Odpowiedzi, które przesunęły Cię najbardziej`}
      </h3>
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {shown.map(([axis, name, top]) => (
          <TopAnswersGroup
            key={axis}
            axis={axis}
            name={name}
            top={top}
            arrows={arrows}
          />
        ))}
      </div>
    </>
  );
};
