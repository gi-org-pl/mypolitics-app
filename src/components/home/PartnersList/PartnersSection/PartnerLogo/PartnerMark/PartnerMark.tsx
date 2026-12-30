import { MARK_STATE_CLASS_NAME } from "./PartnerMark.constants";
import type { PartnerMarkProps } from "./PartnerMark.types";

// What a tile shows of an organisation: its logo, loaded when the wall comes
// near, in grey at 28 px (22 on a phone; a square mark taller), or - without
// an official logo file good enough for the wall - its name, set in grey
// bold type in the same place, a little stronger than the logos so that the
// text keeps 4.5:1 on white (5.2:1; at the logos' 70% it was 4.0:1). Both
// take their colour while the link of the tile is hovered or holds the focus.
export const PartnerMark = ({ partner }: PartnerMarkProps) => {
  const { title, logoUrl, isSquare } = partner;

  return logoUrl ? (
    <img
      src={logoUrl}
      alt={title}
      title={title}
      loading="lazy"
      decoding="async"
      className={`w-auto max-w-19 object-contain opacity-70 grayscale group-focus-within:grayscale-0 group-hover:grayscale-0 md:max-w-30 ${MARK_STATE_CLASS_NAME} ${
        isSquare ? "h-9 md:h-11" : "h-5.5 md:h-7"
      }`}
    />
  ) : (
    <span
      className={`text-center text-sm leading-4.5 font-bold wrap-break-word text-gi-dark-gray opacity-80 group-focus-within:text-gi-primary group-hover:text-gi-primary md:text-base md:leading-5 ${MARK_STATE_CLASS_NAME}`}
    >
      {title}
    </span>
  );
};
