import { useLingui } from "@lingui/react/macro";
import { useMemo, useRef } from "react";

import { toOrientationGroups } from "@/utils/editor/toOrientationGroups";
import { readText } from "@/utils/quiz-draft/to-app/readText";

import { BuildBand } from "../BuildBand/BuildBand";
import { BuildChat } from "../BuildChat/BuildChat";
import { BuildFooter } from "../BuildFooter/BuildFooter";
import { BuildPiece } from "../BuildPiece/BuildPiece";
import { BuildQuestion } from "../BuildQuestion/BuildQuestion";
import { BuildResult } from "../BuildResult/BuildResult";
import { useBuildFocus } from "../utils/useBuildFocus";
import type { BuildStageProps } from "./BuildStage.types";

// The quiz being made, the same one whichever way it is made: its band, one
// question beside the result it leads to, and the step that publishes it.
export const BuildStage = ({ slug, build, onStart }: BuildStageProps) => {
  const { t, i18n } = useLingui();
  const { draft, count, way } = build;
  const lang = draft.languages.default;
  const title = readText(draft.copies, "title", lang, lang) ?? "";
  const groups = useMemo(() => toOrientationGroups(draft, i18n), [draft, i18n]);
  const orientations = useMemo(
    () => groups.flatMap((group) => group.orientations),
    [groups],
  );
  const isByHand = way === "blank";
  const stageRef = useRef<HTMLDivElement>(null);

  useBuildFocus(stageRef, build);

  return (
    <div
      ref={stageRef}
      role="group"
      aria-label={title}
      tabIndex={-1}
      className="flex w-full flex-col rounded-3xl bg-white text-gi-primary outline-none"
    >
      <p role="status" className="sr-only">
        {build.isSent
          ? t`Quiz czeka na sprawdzenie`
          : build.missing === 0 && t`Quiz jest gotowy`}
      </p>
      <BuildBand
        slug={slug}
        title={title}
        orientations={orientations}
        count={count}
        isByHand={isByHand}
        onAdd={build.add}
      />
      <div className="relative grid gap-2 p-2 md:gap-4 md:p-4 lg:grid-cols-2 lg:gap-6 lg:p-6">
        <BuildPiece
          label={t`Pytania`}
          isBuilt={count > 2}
          isNext={isByHand && count === 2}
          isNamed={isByHand}
          onAdd={build.add}
        >
          <BuildQuestion
            draft={draft}
            groups={groups}
            onChange={build.change}
          />
        </BuildPiece>
        <BuildPiece
          label={t`Strona wyniku`}
          isBuilt={count > 3}
          isNext={isByHand && count === 3}
          isNamed={isByHand}
          onAdd={build.add}
        >
          <BuildResult draft={draft} isShown={count > 3} />
        </BuildPiece>
        <BuildChat
          title={title}
          questions={draft.questions.map(
            ({ copies }) => readText(copies, "text", lang, lang) ?? "",
          )}
          resultCount={orientations.length}
          isShown={way === "ai" && count === 0}
          onPaste={build.paste}
        />
      </div>
      <BuildFooter
        missing={build.missing}
        isSent={build.isSent}
        onSend={build.send}
        onStart={onStart}
      />
    </div>
  );
};
