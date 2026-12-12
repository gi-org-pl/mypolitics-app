import type { ImageKind, ImageStore } from "@/types/common";

// Athena's Avatar draws a person in place of an image that fails to load. An
// orientation is not a person, and where it has no image the modules draw
// their own empty mark: with this class a failed image leaves the same empty
// mark instead of the person.
export const AVATAR_WITHOUT_PLACEHOLDER_CLASS_NAME =
  "[&>[aria-hidden=true]]:hidden";

// How an image is fitted into the place it is drawn in, by its kind. A
// picture covers the place, cut to its shape. A glyph is drawn whole, at its
// own size, in the middle, and is made smaller only when it would not fit: it
// is never enlarged and never cut. Quizzes in use send the icons of their
// ideologies as bare glyphs of 12-21 by 13-19 px, and a glyph that covered a
// round cap of 32 px showed as a cut part of itself.
export const IMAGE_FIT_CLASS_NAMES: Record<ImageKind, string> = {
  picture: "object-cover",
  glyph: "object-scale-down",
};

// The mark at the start of a chip or a pill, beside the name, by the kind of
// its image: a glyph keeps its 32 px place and is pulled into the padding so
// its own shape lines up; a picture is a 28 px disc, as an avatar is. Both
// leave the gap of the chip to the name - a picture with a margin of its own
// touched the name.
export const PILL_IMAGE_CLASS_NAMES: Record<ImageKind, string> = {
  glyph: "-ml-2.5 -mr-2 size-8",
  picture: "-ml-2 size-7 rounded-full",
};

// The same for an image Athena's Avatar draws: the Avatar covers its place by
// itself, so only a glyph needs a word.
export const AVATAR_IMAGE_FIT_CLASS_NAMES: Record<ImageKind, string> = {
  picture: "",
  glyph: "[&>img]:object-scale-down",
};

// The host the app loads the images of quizzes from: a host of the app's own
// domain, so that showing a quiz sends nothing to another company before the
// visitor has chosen in the cookie settings. It serves the storage space the
// images were uploaded to (`orlow`, DigitalOcean Spaces, fra1) under the same
// object keys.
export const OWN_IMAGE_ORIGIN = "https://files.mypolitics.pl";

// Where the data of quizzes says their images are: each place by its host and
// the path its object keys start after. An image there is read from
// `OWN_IMAGE_ORIGIN` at the same key. These are the own host itself, the
// space `orlow` under its three addresses, and two older copies - the space
// `mypolitics-cdn` of the same region and the S3 bucket of that name - whose
// every image the space `orlow` holds under the same key.
export const IMAGE_STORES: readonly ImageStore[] = [
  { host: "files.mypolitics.pl", pathPrefix: "/" },
  { host: "orlow.fra1.cdn.digitaloceanspaces.com", pathPrefix: "/" },
  { host: "orlow.fra1.digitaloceanspaces.com", pathPrefix: "/" },
  { host: "fra1.digitaloceanspaces.com", pathPrefix: "/orlow/" },
  { host: "fra1.digitaloceanspaces.com", pathPrefix: "/mypolitics-cdn/" },
  { host: "mypolitics-cdn.s3-eu-central-1.amazonaws.com", pathPrefix: "/" },
];
