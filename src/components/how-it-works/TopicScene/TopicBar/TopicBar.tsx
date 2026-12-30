import { Trans } from "@lingui/react/macro";

import arrowRightIcon from "@/assets/icons/arrow-right.svg";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { TopicSegment } from "../TopicSegment/TopicSegment";
import type { TopicBarProps } from "./TopicBar.types";

// A character with the part of its result each topic makes, and its percent
// before and after a topic is picked.
export const TopicBar = ({
  orientation,
  before,
  after,
  topics,
  pickedId,
}: TopicBarProps) => {
  const from = Math.round(before);
  const to = Math.round(after);

  return (
    <li className="flex min-w-0 flex-col gap-2">
      <span className="flex min-w-0 items-center gap-2 text-base leading-5 font-bold">
        <OrientationAvatar
          color={orientation.color}
          avatar={orientation.avatar}
          size="pill"
        />
        <span className="min-w-0 grow wrap-break-word">{orientation.name}</span>
        <span className="flex shrink-0 items-center gap-1.5 text-lg tabular-nums">
          <span className={pickedId ? "font-normal text-gi-dark-gray" : ""}>
            {from}%
          </span>
          {pickedId && (
            <>
              <span className="sr-only">
                <Trans>po wyborze tematu</Trans>
              </span>
              <span
                aria-hidden="true"
                className={`${ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
                style={getIconMaskStyle(arrowRightIcon)}
              />
              <span key={pickedId} className={FADE_IN_CLASS_NAME}>
                {to}%
              </span>
            </>
          )}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="flex h-6 w-full gap-1 overflow-hidden rounded-full"
      >
        {topics.map((topic) => (
          <TopicSegment
            key={topic.id}
            topic={topic}
            color={orientation.color}
            isPale={pickedId !== undefined && topic.id !== pickedId}
          />
        ))}
      </span>
    </li>
  );
};
