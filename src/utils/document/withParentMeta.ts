import type { MetaDescriptor } from "react-router";

import type { MetaMatch } from "@/types/document";

import { mergeMeta } from "./mergeMeta";

// The head tags of a route on top of those of its parent. React Router uses
// the `meta` of the deepest route that has one and drops the rest, so a
// route that adds one tag would lose the title of the site. This keeps every
// tag of the parent that the route does not set itself, then adds the
// route's own. `matches` is what React Router hands to `meta`: the routes
// from the root down to this one, each with the tags it ended up with.
export const withParentMeta = (
  matches: ReadonlyArray<MetaMatch | undefined>,
  own: MetaDescriptor[],
): MetaDescriptor[] => mergeMeta(matches.at(-2)?.meta ?? [], own);
