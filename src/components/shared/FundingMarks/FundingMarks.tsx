import { FUNDING_MARKS } from "@/constants/funding";

import { FundingClause } from "../FundingClause/FundingClause";
import { FundingSentence } from "../FundingSentence/FundingSentence";
import { FundingSigns } from "../FundingSigns/FundingSigns";
import type { FundingMarksProps } from "./FundingMarks.types";

// The funding strip of a grant's programme, the last thing before the footer
// on every /edu page and on a quiz the programme paid for: the official signs,
// and the funding sentence with the clause on the authors' responsibility -
// beside them from the laptop up, under them below that. The white field is
// part of the marking: the guidelines want the full-colour set on white.
export const FundingMarks = ({
  marks = FUNDING_MARKS.fm,
}: FundingMarksProps) => (
  <section className="flex w-full flex-col gap-4 bg-white lg:flex-row lg:items-center lg:justify-between lg:gap-12">
    <FundingSigns signs={marks.signs} />
    <div className="flex max-w-160 flex-col gap-1">
      <FundingSentence marks={marks} />
      <FundingClause />
    </div>
  </section>
);
