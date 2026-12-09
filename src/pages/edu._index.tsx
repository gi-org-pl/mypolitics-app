import { Trans } from "@lingui/react/macro";
import type { MetaArgs } from "react-router";

import { EDU_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getEduPageMeta } from "@/utils/edu/getEduPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getEduPageMeta(EDU_HEAD, PATHS.edu, matches);

// The landing of the educational section (#751). Its sections come with
// #747; until then it holds its heading.
export default function EduPage() {
  return (
    <div className="mx-auto box-content flex max-w-300 flex-col gap-4 px-4 pt-4 pb-8 md:gap-8 md:pt-8 md:pb-24">
      <h1 className="font-(family-name:--font-family-poppins) text-4xl leading-11 font-bold text-gi-primary md:text-[56px] md:leading-16">
        <Trans>Quizy Edukacyjne</Trans>
      </h1>
    </div>
  );
}
