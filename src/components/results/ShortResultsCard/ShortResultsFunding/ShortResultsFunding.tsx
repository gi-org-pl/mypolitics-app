import type { FundingMarksSet } from "@/constants/funding";

import { ShortResultsBlock } from "../ShortResultsBlock/ShortResultsBlock";
import { FUNDING_SIGNS_HEIGHT_CLASS_NAME } from "../ShortResultsCard.constants";

interface ShortResultsFundingProps {
  funding: FundingMarksSet[];
}

// Who paid for the quiz, the last thing on the card: the official short set of
// signs of each programme, in full colour on the white of the block, as the
// guidelines of NIW-CRSO want it on a background that is not plain. The card
// says the same in words in its description.
export const ShortResultsFunding = ({ funding }: ShortResultsFundingProps) => (
  <ShortResultsBlock
    testId="short-results-funding"
    className="mx-auto flex w-fit flex-col items-start gap-3"
  >
    {funding.map(({ shortSet }) => (
      <img
        key={shortSet}
        src={shortSet}
        alt=""
        className={`w-auto max-w-none ${FUNDING_SIGNS_HEIGHT_CLASS_NAME}`}
      />
    ))}
  </ShortResultsBlock>
);
