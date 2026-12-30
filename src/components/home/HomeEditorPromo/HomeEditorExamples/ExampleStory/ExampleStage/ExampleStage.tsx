import type { ExampleStageProps } from "./ExampleStage.types";
import { StageAxis } from "./StageAxis/StageAxis";
import { StageCharacters } from "./StageCharacters/StageCharacters";
import { StageCompass } from "./StageCompass/StageCompass";
import { StageRanking } from "./StageRanking/StageRanking";

// The result the group walks to, drawn with the parts the result screen
// draws that kind of module with. It fills a square.
export const ExampleStage = ({
  stage,
  orientations,
  hasResults,
}: ExampleStageProps) => {
  switch (stage.kind) {
    case "compass":
      return <StageCompass stage={stage} orientations={orientations} />;
    case "characters":
      return <StageCharacters orientations={orientations} />;
    case "ranking":
      return (
        <StageRanking
          stage={stage}
          orientations={orientations}
          hasResults={hasResults}
        />
      );
    case "axis":
      return <StageAxis stage={stage} orientations={orientations} />;
  }
};
