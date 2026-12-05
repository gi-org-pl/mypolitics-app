import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";

import type { ArchetypeIllustrationRowProps } from "../ArchetypeIllustration.types";

// One row of the illustrated ranking under the leader: a bar without a
// number.
export const ArchetypeIllustrationRow = ({
  entry,
}: ArchetypeIllustrationRowProps) => (
  <li data-testid="archetype-illustration-row" className="min-w-0">
    <UniversalAxis start={entry} marker={false} showValues={false} />
  </li>
);
