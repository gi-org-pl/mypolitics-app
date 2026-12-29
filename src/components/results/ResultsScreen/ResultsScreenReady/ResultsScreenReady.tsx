import { useMemo, useState } from "react";

import type { ResultsTab } from "@/components/results/ResultsHeader/ResultsHeader.types";
import { QuizVoiceContext } from "@/utils/module-scene/quizVoiceContext";
import { toQuizVoice } from "@/utils/module-scene/toQuizVoice";
import { getShortResults } from "@/utils/short-results/getShortResults";
import { isShortResultsEmpty } from "@/utils/short-results/isShortResultsEmpty";

import { ResultsScreenContent } from "../ResultsScreenContent/ResultsScreenContent";
import { ResultsScreenFrame } from "../ResultsScreenFrame/ResultsScreenFrame";
import type { ResultsScreenReadyProps } from "./ResultsScreenReady.types";

// A result that is read, in the frame of its quiz. It opens on the comparison
// tab when it is opened with a comparison link. Its band offers the picture of
// the short results while the results are shown, also to somebody who follows
// a link to them, since the picture names nobody; a result the short card has
// nothing of has none. The quiz is also the one whose words the modules
// carry.
export const ResultsScreenReady = (props: ResultsScreenReadyProps) => {
  const { survey, resolved, linkPeople } = props;
  const [activeTab, setActiveTab] = useState<ResultsTab>(
    resolved.header && linkPeople ? "comparison" : "results",
  );
  const shortResults = useMemo(() => getShortResults(resolved), [resolved]);
  const voice = useMemo(() => toQuizVoice(survey), [survey]);
  const hasPicture =
    activeTab === "results" && !isShortResultsEmpty(shortResults);

  return (
    <ResultsScreenFrame
      survey={survey}
      shortResults={hasPicture ? shortResults : undefined}
    >
      <QuizVoiceContext value={voice}>
        <ResultsScreenContent
          {...props}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </QuizVoiceContext>
    </ResultsScreenFrame>
  );
};
