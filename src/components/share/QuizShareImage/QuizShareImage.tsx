import {
  SHARE_IMAGE_COLORS,
  SHARE_IMAGE_DESCRIPTION_MAX_LINES,
  SHARE_IMAGE_DESCRIPTION_SHORT_MAX_LINES,
  SHARE_IMAGE_FONT_FAMILIES,
  SHARE_IMAGE_HEIGHT,
  SHARE_IMAGE_NAME_MAX_LINES,
  SHARE_IMAGE_WIDTH,
} from "@/constants/share";
import type { QuizShareImageProps } from "./QuizShareImage.types";
import { QuizShareImageFunding } from "./QuizShareImageFunding/QuizShareImageFunding";

// The link preview image of a quiz, 1200 x 630: the myPolitics logo, the name
// of the quiz, what it is about, and the address of the site, on the light
// background of the brand with a band of its blues. A quiz that a programme
// paid for has its signs at the foot. It is not shown in the app:
// `renderShareImage` turns it into a PNG when the app is built, with Satori,
// which reads inline styles and flex layout only.
export const QuizShareImage = ({
  name,
  description,
  logoSrc,
  host,
  fundingSets = [],
}: QuizShareImageProps) => (
  <div
    style={{
      width: SHARE_IMAGE_WIDTH,
      height: SHARE_IMAGE_HEIGHT,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: fundingSets.length > 0 ? "56px 80px 0" : "72px 80px",
      backgroundColor: SHARE_IMAGE_COLORS.background,
      borderBottom: `16px solid ${SHARE_IMAGE_COLORS.lightBlue}`,
      fontFamily: SHARE_IMAGE_FONT_FAMILIES,
    }}
  >
    <img src={logoSrc} alt="" width={366} height={60} />

    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div
        style={{
          display: "block",
          fontSize: 64,
          fontWeight: 700,
          lineHeight: 1.1,
          color: SHARE_IMAGE_COLORS.darkTeal,
          lineClamp: SHARE_IMAGE_NAME_MAX_LINES,
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontSize: 30,
          fontWeight: 400,
          lineHeight: 1.35,
          display: "block",
          color: SHARE_IMAGE_COLORS.darkBlue,
          maxWidth: 1000,
          lineClamp:
            fundingSets.length > 1
              ? SHARE_IMAGE_DESCRIPTION_SHORT_MAX_LINES
              : SHARE_IMAGE_DESCRIPTION_MAX_LINES,
        }}
      >
        {description}
      </div>
    </div>

    {fundingSets.length > 0 ? (
      <QuizShareImageFunding host={host} sets={fundingSets} />
    ) : (
      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: SHARE_IMAGE_COLORS.darkBlue,
        }}
      >
        {host}
      </div>
    )}
  </div>
);
