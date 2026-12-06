import { useLingui } from "@lingui/react/macro";
import { useId, useMemo, useState } from "react";

import { getDebugResult } from "@/utils/survey/debug/getDebugResult";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";

import { SurveyDebugAnswers } from "./SurveyDebugAnswers/SurveyDebugAnswers";
import { SurveyDebugBuild } from "./SurveyDebugBuild/SurveyDebugBuild";
import { SurveyDebugFill } from "./SurveyDebugFill/SurveyDebugFill";
import { PANEL_CLASS_NAME } from "./SurveyDebugPanel.constants";
import type { SurveyDebugPanelProps } from "./SurveyDebugPanel.types";
import { SurveyDebugPanelHeader } from "./SurveyDebugPanelHeader/SurveyDebugPanelHeader";
import { SurveyDebugQuestion } from "./SurveyDebugQuestion/SurveyDebugQuestion";
import { SurveyDebugResult } from "./SurveyDebugResult/SurveyDebugResult";
import { useSurveyDebugActions } from "./utils/useSurveyDebugActions";

// The debug panel of a quiz: what the answers add up to so far, recomputed
// after every answer, the tools that answer for the taker, the current
// question as data, the answers and the hand-in as JSON, and what the build
// was given. It reads and changes the same session as the questionnaire.
// Open at first; it can be folded to its header.
export const SurveyDebugPanel = ({ survey }: SurveyDebugPanelProps) => {
  const { t } = useLingui();
  const { session } = useSurveySession(survey);
  const { fill, load } = useSurveyDebugActions(survey);
  const result = useMemo(
    () => getDebugResult(survey, session),
    [survey, session],
  );
  const [isOpen, setIsOpen] = useState(true);
  const contentId = useId();

  return (
    <aside aria-label={t`Panel debugowania`} className={PANEL_CLASS_NAME}>
      <SurveyDebugPanelHeader
        isOpen={isOpen}
        contentId={contentId}
        onToggle={() => setIsOpen((wasOpen) => !wasOpen)}
      />
      <div id={contentId} hidden={!isOpen} className="flex flex-col gap-5">
        <SurveyDebugResult
          result={result}
          done={session.entries.length}
          all={survey.questions.length}
        />
        <SurveyDebugFill survey={survey} onFill={fill} />
        <SurveyDebugQuestion survey={survey} session={session} />
        <SurveyDebugAnswers
          survey={survey}
          session={session}
          input={result.input}
          onLoad={load}
        />
        <SurveyDebugBuild />
      </div>
    </aside>
  );
};
