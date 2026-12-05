import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

interface InsightTitles {
  agree: MessageDescriptor;
  differ: MessageDescriptor;
}

// The titles of the two cards: said to the people compared when the viewer
// is one of them ("you"), and of them when the viewer is not - a link opened
// by someone who is not in it ("them") - for two people or a group.
export const INSIGHT_TITLES: Record<
  "you" | "them",
  Record<"pair" | "group", InsightTitles>
> = {
  you: {
    pair: { agree: msg`Tu się zgadzacie`, differ: msg`Tu się różnicie` },
    group: {
      agree: msg`Tu się wszyscy zgadzacie`,
      differ: msg`Tu najbardziej się różnicie`,
    },
  },
  them: {
    pair: { agree: msg`Tu się zgadzają`, differ: msg`Tu się różnią` },
    group: {
      agree: msg`Tu się wszyscy zgadzają`,
      differ: msg`Tu najbardziej się różnią`,
    },
  },
};
