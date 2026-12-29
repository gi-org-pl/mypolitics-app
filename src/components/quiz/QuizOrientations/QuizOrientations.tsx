import { Trans, useLingui } from "@lingui/react/macro";
import { useMemo, useRef, useState } from "react";

import { PillTabs } from "@/components/shared/PillTabs/PillTabs";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import type { Orientation } from "@/types/orientation";
import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";

import { QuizBackground } from "../QuizBackground/QuizBackground";
import { QuizOrientationDetails } from "./QuizOrientationDetails/QuizOrientationDetails";
import { QuizOrientationList } from "./QuizOrientationList/QuizOrientationList";
import {
  MIN_ORIENTATION_COUNT,
  ORIENTATION_PREVIEW_COUNT,
  TABS_CLASS_NAME,
} from "./QuizOrientations.constants";
import type { QuizOrientationsProps } from "./QuizOrientations.types";
import { getOrientationGroups } from "./utils/getOrientationGroups";

// Every orientation the result of a quiz can give, the main result first, so
// a person sees what is possible before starting and can read what each one
// is: pressing one opens the dialog the results open. Orientations of one
// group are headed by its name. Several groups that fit together are one
// list; when there are more, tabs switch between them. A quiz with too few
// has no section.
export const QuizOrientations = ({
  survey,
  slug,
  colors,
}: QuizOrientationsProps) => {
  const { i18n, t } = useLingui();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [tab, setTab] = useState("");
  const [open, setOpen] = useState<Orientation>();
  const groups = useMemo(
    () => getOrientationGroups(survey, i18n),
    [survey, i18n],
  );
  const all = groups.flatMap(({ orientations }) => orientations);

  if (all.length < MIN_ORIENTATION_COUNT) return null;

  const isMixed = groups.length > 1;
  const hasTabs = isMixed && all.length > ORIENTATION_PREVIEW_COUNT;
  const tabs = groups.map((group, index) => ({
    ...group,
    value: `orientations-${index}`,
  }));
  const active = tabs.find(({ value }) => value === tab) ?? tabs[0];
  const panel = getTabPanelIdentity(active.value);

  return (
    <section className="relative w-full overflow-hidden py-16 md:py-28">
      <QuizBackground
        slug={slug}
        colors={colors}
        mode="light"
        textRef={headingRef}
      />
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col items-center gap-8 md:gap-10`}
      >
        <h2
          ref={headingRef}
          className="max-w-full text-center font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold wrap-break-word text-gi-primary md:text-[40px] md:leading-12"
        >
          {isMixed ? <Trans>Możliwe wyniki</Trans> : active.label}
        </h2>
        {hasTabs && (
          <div className={TABS_CLASS_NAME}>
            <PillTabs
              label={t`Możliwe wyniki`}
              tabs={tabs.map(({ value, label }) => ({ value, label }))}
              value={active.value}
              onChange={setTab}
            />
          </div>
        )}
        <div
          role={hasTabs ? "tabpanel" : undefined}
          id={hasTabs ? panel.id : undefined}
          aria-labelledby={hasTabs ? panel.labelledBy : undefined}
          className="w-full min-w-0"
        >
          <QuizOrientationList
            key={active.value}
            orientations={hasTabs ? active.orientations : all}
            onOpen={setOpen}
          />
        </div>
      </div>
      <QuizOrientationDetails
        orientation={open}
        onClose={() => setOpen(undefined)}
      />
    </section>
  );
};
