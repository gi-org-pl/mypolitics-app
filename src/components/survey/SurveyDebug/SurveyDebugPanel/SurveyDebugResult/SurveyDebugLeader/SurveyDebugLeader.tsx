import { Trans } from "@lingui/react/macro";

import { formatScoreValue } from "@/utils/survey/debug/formatScoreValue";

import type { SurveyDebugLeaderProps } from "./SurveyDebugLeader.types";

// The leader of the result as the result screen resolves it. Below a partial
// match there is none, and the header's orientation is named as the closest;
// a quiz with no header has neither.
export const SurveyDebugLeader = ({
  resolved: { leader, header },
}: SurveyDebugLeaderProps) => {
  if (leader) {
    const name = leader.orientation.name ?? leader.orientation.id;
    const value = formatScoreValue(leader.value);

    return (
      <span data-testid="debug-leader">
        <strong>{name}</strong> {value}
      </span>
    );
  }

  if (header?.orientation) {
    const name = header.orientation.name ?? header.orientation.id;
    const value = formatScoreValue(header.confidence);

    return (
      <span data-testid="debug-leader">
        <Trans>
          Brak (najbliżej: {name} {value})
        </Trans>
      </span>
    );
  }

  return (
    <span data-testid="debug-leader">
      <Trans>Brak</Trans>
    </span>
  );
};
