import { useContext } from "react";

import { AuthorNote } from "@/components/results/AuthorNote/AuthorNote";
import { PointThrow } from "@/components/results/PointThrow/PointThrow";
import { SceneNoteContext } from "@/utils/module-scene/sceneNoteContext";

import { AnswerList } from "./AnswerList/AnswerList";
import type { AnswersStageProps } from "./AnswersStage.types";
import { SceneVerdict } from "./SceneVerdict/SceneVerdict";

// The one order in which a module is explained: what is picked, its picture,
// the result, why it is so, and the answers that made it. From the tablet up
// the dialog keeps its height, the picture and the words stay and only the
// answers scroll; on a phone the whole sheet does. The result is said once
// the picture shows it.
export const AnswersStage = ({
  picker,
  toy,
  picked,
  verdict,
  rule,
  groups,
  listRef,
  play: { tosses, isSettled },
}: AnswersStageProps) => {
  const note = useContext(SceneNoteContext);
  const shown = groups.filter(({ items }) => items.length > 0);
  const hasAnswers = shown.length > 0;

  return (
    <div
      data-testid="scene-stage"
      className={`relative flex grow flex-col ${hasAnswers ? "md:h-[min(34rem,calc(100dvh-11rem))]" : ""}`}
    >
      {picker}
      <div className="flex flex-col gap-3 md:grid md:min-h-0 md:grow md:grid-cols-[minmax(0,1fr)_22rem] md:grid-rows-[minmax(0,1fr)] md:gap-6">
        <div
          data-surface="stage"
          className="-mx-[23px] flex min-w-0 flex-col justify-center bg-gi-light-gray px-6 py-3 md:mx-0 md:min-h-72 md:rounded-2xl md:p-4"
        >
          {toy}
        </div>
        <div
          className={`flex min-w-0 flex-col gap-3 md:min-h-0 ${hasAnswers ? "" : "max-md:pb-4 md:justify-center"}`}
        >
          <SceneVerdict verdict={verdict} rule={rule} isShown={isSettled} />
          {note && <AuthorNote text={note} />}
          {hasAnswers && (
            <AnswerList key={picked} ref={listRef} groups={shown} />
          )}
        </div>
      </div>
      {tosses.map((toss) => (
        <PointThrow key={`${picked}-${toss.id}`} toss={toss} />
      ))}
    </div>
  );
};
