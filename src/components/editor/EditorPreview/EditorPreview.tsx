import { SurveyQuestionnaire } from "@/components/survey/SurveyQuestionnaire/SurveyQuestionnaire";
import { SurveyLoadStatus } from "@/types/survey";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";

import type { EditorPreviewProps } from "./EditorPreview.types";
import { PreviewHeader } from "./PreviewHeader/PreviewHeader";
import { PreviewQuestions } from "./PreviewQuestions/PreviewQuestions";
import { PreviewResult } from "./PreviewResult/PreviewResult";
import { PreviewTabs } from "./PreviewTabs/PreviewTabs";
import { usePreviewRun } from "./utils/usePreviewRun";

// "Wypróbuj": the author takes their own quiz as a taker would. The
// questionnaire is the real one, run on the draft mapped to the app's quiz in
// the default language, with the questions that have no text left out; its
// session stays in memory (`LocalSessionContext`), so nothing is handed in,
// read from the API or remembered. When the run is finished - or the author
// asks for the result early - the result screen is the real one too,
// calculated in the browser from the answers given.
//
// On a computer the questions of the run stand beside the questionnaire,
// with the one on screen marked; on a phone the questionnaire has the width.
// The header says the quiz is not published, starts the run again, and goes
// back to the tab "Wypróbuj" was opened from.
export const EditorPreview = ({ draft, tab }: EditorPreviewProps) => {
  const run = usePreviewRun(draft);

  return (
    <div className="flex w-full flex-col bg-white md:rounded-3xl md:border md:border-gi-dark-ash">
      <PreviewHeader
        title={run.survey.name}
        draftId={draft.id}
        tab={tab}
        onRestart={run.restart}
      />
      <PreviewTabs draftId={draft.id} />
      <div className="flex flex-col bg-gi-ash px-4 pt-4 pb-8 md:flex-row md:items-start md:gap-6 md:rounded-b-3xl md:p-6">
        {run.result ? (
          <PreviewResult
            draftId={draft.id}
            survey={run.survey}
            result={run.result}
          />
        ) : (
          <>
            <div className="min-w-0 flex-1">
              <LocalSessionContext value={run.store}>
                <SurveyQuestionnaire
                  key={run.key}
                  load={{ status: SurveyLoadStatus.Ready, survey: run.survey }}
                  onRetry={run.restart}
                  onResultOpen={run.finish}
                />
              </LocalSessionContext>
            </div>
            <PreviewQuestions
              survey={run.survey}
              store={run.store}
              onShowResult={run.finish}
            />
          </>
        )}
      </div>
    </div>
  );
};
