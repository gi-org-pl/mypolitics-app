import type { ModulesComparison } from "@/components/results/ResultsColumns/ResultsColumns.types";
import type { FriendSide } from "@/types/comparison";
import type { ResolvedResult } from "@/types/results";
import type { Survey } from "@/types/survey";
import { resolveModules } from "@/utils/result-modules/resolveModules";

// Every friend of a group laid over the modules of the taker: each one's
// result resolved as the taker's is, against the leader of the taker. Fewer
// than two friends are no group.
export const toModulesGroup = (
  survey: Survey,
  resolved: Pick<ResolvedResult, "leader">,
  friends: readonly FriendSide[],
): ModulesComparison[] | undefined =>
  friends.length > 1
    ? friends.map(({ orientation, result }) => ({
        orientation,
        modules: resolveModules({ survey, result, leader: resolved.leader }),
      }))
    : undefined;
