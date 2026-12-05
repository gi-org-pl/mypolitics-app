import type { MetaDescriptor } from "react-router";

// What a head tag is about, so that a route can replace the tag of its
// parent: the title, a `name` or a `property` of a meta tag, or the `rel` of
// a link. A tag that is about none of these has no key and is never
// replaced.
export const toMetaKey = (descriptor: MetaDescriptor): string | undefined => {
  if ("title" in descriptor) return "title";
  if ("name" in descriptor) return `name:${String(descriptor.name)}`;
  if ("property" in descriptor) {
    return `property:${String(descriptor.property)}`;
  }
  if ("tagName" in descriptor && descriptor.tagName === "link") {
    return `link:${String(descriptor.rel)}`;
  }

  return undefined;
};
