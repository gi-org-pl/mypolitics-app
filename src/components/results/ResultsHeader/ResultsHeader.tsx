import { useLingui } from "@lingui/react/macro";
import type { CSSProperties } from "react";
import { NoMatchMark } from "@/components/shared/NoMatchMark/NoMatchMark";
import { ResultRing } from "@/components/shared/ResultRing/ResultRing";
import { getHeaderResult } from "@/utils/results/header/getHeaderResult";
import { getLongestWordLength } from "@/utils/text/getLongestWordLength";
import { toSingleLine } from "@/utils/text/toSingleLine";
import {
  NAME_SIZE_BESIDE_EXTRAS_CLASS_NAME,
  NAME_SIZE_CLASS_NAME,
  SURFACE_CLASS_NAMES,
} from "./ResultsHeader.constants";
import type { ResultsHeaderProps } from "./ResultsHeader.types";
import { ResultsHeaderConfidence } from "./ResultsHeaderConfidence/ResultsHeaderConfidence";
import { ResultsHeaderLinkButton } from "./ResultsHeaderLinkButton/ResultsHeaderLinkButton";
import { ResultsHeaderLowMatchNotice } from "./ResultsHeaderLowMatchNotice/ResultsHeaderLowMatchNotice";
import { ResultsHeaderSlogan } from "./ResultsHeaderSlogan/ResultsHeaderSlogan";
import { ResultsHeaderTabs } from "./ResultsHeaderTabs/ResultsHeaderTabs";
import { getSafeLink } from "./utils/getSafeLink";

export const ResultsHeader = ({
  orientation,
  confidence,
  linkLabel,
  lowMatch,
  lowMatchLabel,
  headingLevel = 1,
  surface = "ash",
  activeTab,
  onTabChange,
}: ResultsHeaderProps) => {
  const { t } = useLingui();
  const Heading = `h${headingLevel}` as const;

  const result = getHeaderResult(orientation, confidence, lowMatch);
  const name = result ? result.name : t`Brak dopasowania`;
  const sloganText = result ? toSingleLine(orientation?.slogan) : "";
  const safeLink = result
    ? getSafeLink(orientation?.websiteUrl, linkLabel)
    : null;
  const hasExtras = sloganText !== "" || safeLink !== null;
  const noticeText = result?.band === "none" ? toSingleLine(lowMatchLabel) : "";

  return (
    <div className="@container w-full min-w-0">
      <div
        data-testid="results-header-surface"
        className={`flex flex-col gap-4 p-4 @xl:px-6 @xl:py-4.5 ${SURFACE_CLASS_NAMES[surface]}`}
      >
        <div className="flex flex-col gap-6 @xl:min-h-[79px] @xl:flex-row @xl:items-center @xl:justify-between @xl:gap-2.5">
          <div className="flex min-h-[67px] min-w-0 items-center gap-4">
            {result ? (
              <ResultRing
                confidence={result.confidence}
                band={result.band}
                imageUrl={result.imageUrl}
                avatar={result.avatar}
                color={result.color}
              />
            ) : (
              <NoMatchMark />
            )}
            <div className="min-w-0">
              <Heading
                className={`line-clamp-2 leading-[1.5] font-bold wrap-break-word text-gi-primary ${NAME_SIZE_CLASS_NAME} ${hasExtras ? NAME_SIZE_BESIDE_EXTRAS_CLASS_NAME : ""}`}
                style={
                  {
                    "--name-letters": Math.max(1, getLongestWordLength(name)),
                  } as CSSProperties
                }
              >
                {name}
              </Heading>
              {result && (
                <ResultsHeaderConfidence
                  confidence={result.confidence}
                  band={result.band}
                />
              )}
            </div>
          </div>
          {hasExtras && (
            <div
              data-testid="results-header-extras"
              className="flex min-w-0 flex-wrap items-center gap-2.5 @xl:max-w-1/2 @xl:shrink-0 @xl:flex-col @xl:flex-nowrap @xl:items-end"
            >
              {sloganText !== "" && <ResultsHeaderSlogan text={sloganText} />}
              {safeLink && (
                <ResultsHeaderLinkButton
                  href={safeLink.href}
                  label={safeLink.label}
                />
              )}
            </div>
          )}
        </div>
        {noticeText !== "" && <ResultsHeaderLowMatchNotice text={noticeText} />}
      </div>
      {activeTab && onTabChange && (
        <ResultsHeaderTabs activeTab={activeTab} onTabChange={onTabChange} />
      )}
    </div>
  );
};
