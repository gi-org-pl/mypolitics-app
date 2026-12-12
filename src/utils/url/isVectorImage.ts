const VECTOR_DATA_ADDRESS = /^data:image\/svg\+xml[;,]/i;

// Whether an address is an icon the app wrote itself: an SVG written into
// the address (`toOrientationIconUrl`). Nothing is fetched and nothing is
// measured, and an external file is a picture whatever its name says - no
// SVG from outside is drawn as an icon (#250).
export const isVectorImage = (address?: string | null): boolean =>
  typeof address === "string" && VECTOR_DATA_ADDRESS.test(address.trim());
