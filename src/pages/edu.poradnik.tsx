import { Trans } from "@lingui/react/macro";
import type { MetaArgs } from "react-router";

import { EDU_GUIDE_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getEduPageMeta } from "@/utils/edu/getEduPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getEduPageMeta(EDU_GUIDE_HEAD, PATHS.eduGuide, matches);

// The guide for civics teachers and youth leaders (#751). Its sections come
// with #748; until then it holds its heading.
export default function EduGuidePage() {
  return (
    <div className="mx-auto box-content flex max-w-300 flex-col gap-4 px-4 pt-4 pb-8 md:gap-8 md:pt-8 md:pb-24">
      <h1 className="font-(family-name:--font-family-poppins) text-4xl leading-11 font-bold text-gi-primary md:text-[56px] md:leading-16">
        <Trans>Poradnik myPolitics dla nauczyciela WOS i organizacji</Trans>
      </h1>
    </div>
  );
}
