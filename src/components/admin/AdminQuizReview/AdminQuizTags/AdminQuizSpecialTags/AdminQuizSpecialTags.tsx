import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { AdminQuizSpecialTagRow } from "./AdminQuizSpecialTagRow/AdminQuizSpecialTagRow";
import type { AdminQuizSpecialTagsProps } from "./AdminQuizSpecialTags.types";

// The special tags of the quiz in its review, under the topics: each in a
// row of its own, as the addresses are, with its picture, its name and a
// switch that is on while the quiz has it. The hero row also names the other
// published quizzes tagged hero, since the home page shows only one.
export const AdminQuizSpecialTags = ({
  specialTags,
  heroElsewhere,
  onToggle,
}: AdminQuizSpecialTagsProps) => {
  const { t } = useLingui();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <h3 id={headingId} className="text-lg leading-6 font-bold">
        {t`Tagi specjalne`}
      </h3>
      <ul aria-labelledby={headingId} className="flex flex-col gap-2">
        {specialTags.map((specialTag) => (
          <AdminQuizSpecialTagRow
            key={specialTag.value}
            specialTag={specialTag}
            others={specialTag.value === "hero" ? heroElsewhere : []}
            onToggle={() => onToggle(specialTag.value)}
          />
        ))}
      </ul>
    </section>
  );
};
