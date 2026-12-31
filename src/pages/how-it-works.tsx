import type { MetaArgs } from "react-router";

import { HowItWorksPage } from "@/components/how-it-works/HowItWorksPage/HowItWorksPage";
import { getHowItWorksPageMeta } from "@/utils/how-it-works/getHowItWorksPageMeta";

export const meta = ({ matches }: MetaArgs) => getHowItWorksPageMeta(matches);

export default function HowItWorksRoute() {
  return <HowItWorksPage />;
}
