import type { MetaArgs } from "react-router";

import { Error404 } from "@/components/shared/Error404/Error404";
import { NOT_FOUND_HEAD } from "@/constants/page-heads";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { legacyAddressLoader } from "@/utils/redirects/legacyAddressLoader";

// A legacy quiz address (#885) leads to the landing page of the quiz first.
export const clientLoader = legacyAddressLoader;

// An address the app has no page for: its own title, not to be indexed, and
// no canonical address.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta({ head: NOT_FOUND_HEAD, noIndex: true }, matches);

export default function NotFound() {
  return <Error404 />;
}
