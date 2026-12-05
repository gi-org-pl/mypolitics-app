// What lies inside the ring: one pixel larger than the 55 px that show, on
// every side, so that its edge is covered by the ring drawn over it. The
// padding keeps the image itself at 55 px.
export const RING_IMAGE_CLASS_NAME =
  "absolute inset-[4px] size-[57px] rounded-full p-px";

// The track of the ring - the part the arc leaves: the band colour at 10% on
// the result header's background, as an opaque colour, so that it covers the
// edge under it.
export const RING_TRACK_CLASS_NAME =
  "fill-none stroke-[color-mix(in_srgb,currentColor_10%,var(--color-gi-ash))]";

// How far the track runs on under each end of the arc, in hundredths of the
// circle, so that nothing shows through where the two meet.
export const RING_OVERLAP = 1;
