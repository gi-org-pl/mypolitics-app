import { useLingui } from "@lingui/react/macro";
import type { Ref } from "react";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import type { AnswerGroup } from "@/types/module-scene";

import { AnswerSection } from "./AnswerSection/AnswerSection";

interface AnswerListProps {
  ref?: Ref<HTMLElement>;
  groups: readonly AnswerGroup[];
}

// The answers behind a result, grouped by what they did to it. From the
// tablet up it scrolls by itself, by the keyboard too.
export const AnswerList = ({ ref, groups }: AnswerListProps) => {
  const { t } = useLingui();

  return (
    <section
      ref={ref}
      aria-label={t`Odpowiedzi`}
      tabIndex={0}
      className={`flex flex-col gap-3 rounded-xl pb-5 md:-mr-3 md:min-h-0 md:grow md:overflow-y-auto md:mask-b-from-[calc(100%-1.5rem)] md:pr-3 md:[scrollbar-width:thin] ${FADE_IN_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      {groups.map((group) => (
        <AnswerSection key={group.id} group={group} />
      ))}
    </section>
  );
};
