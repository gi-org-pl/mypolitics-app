import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { Link } from "react-router";

import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import reportIcon from "@/assets/icons/report.svg";
import { EDITOR_LANDING_AUDIENCES } from "@/constants/editor-landing";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

// The kinds of author the general page leads to: one card each, the whole
// card a link to that author's page - four in a row on a laptop, two on a
// tablet, one on a phone. Under its line, what the report prepared on request
// is for there.
export const EditorLandingAudiences = () => {
  const { i18n } = useLingui();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
      >
        <Trans>Dla kogo</Trans>
      </h2>
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        {EDITOR_LANDING_AUDIENCES.map((audience) => (
          <li key={audience.persona.id} className="min-w-0">
            <Link
              to={audience.persona.path}
              className={`flex h-full flex-col gap-2 rounded-3xl bg-gi-ash p-5 text-gi-primary transition-colors hover:bg-gi-dark-ash md:p-6 ${FOCUS_CLASS_NAME}`}
            >
              <span className="flex items-center justify-between gap-3">
                <span className="font-(family-name:--font-family-poppins) text-xl leading-7 font-bold">
                  {i18n._(audience.name)}
                </span>
                <span
                  aria-hidden="true"
                  className={`${LINK_ICON_MASK_CLASS_NAME} h-1.75 w-3 shrink-0 -rotate-90 mask-contain`}
                  style={getIconMaskStyle(chevronDownIcon)}
                />
              </span>
              <span className="text-base leading-5.5 text-gi-dark-gray">
                {i18n._(audience.text)}
              </span>
              <span className="mt-auto flex items-center gap-3 pt-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white">
                  <span
                    aria-hidden="true"
                    className={`${LINK_ICON_MASK_CLASS_NAME} size-6 mask-contain`}
                    style={getIconMaskStyle(reportIcon)}
                  />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-sm leading-4.5 text-gi-dark-gray">
                    <Trans>Raport na życzenie</Trans>
                  </span>{" "}
                  <span className="text-base leading-5 font-bold">
                    {i18n._(audience.reportUse)}
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
