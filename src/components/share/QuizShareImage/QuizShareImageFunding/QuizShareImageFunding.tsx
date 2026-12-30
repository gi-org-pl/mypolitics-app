import {
  SHARE_IMAGE_COLORS,
  SHARE_IMAGE_FUNDING_HEIGHT,
  SHARE_IMAGE_FUNDING_STACKED_HEIGHT,
} from "@/constants/share";

interface QuizShareImageFundingProps {
  host: string;
  sets: string[];
}

// The foot of the share image of a quiz that a programme paid for: a white
// field across the whole image, with the address of the site and the official
// short set of signs of each programme, unchanged.
export const QuizShareImageFunding = ({
  host,
  sets,
}: QuizShareImageFundingProps) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      margin: "0 -80px",
      padding: "22px 80px",
      backgroundColor: SHARE_IMAGE_COLORS.white,
    }}
  >
    <div
      style={{
        fontSize: 28,
        fontWeight: 700,
        color: SHARE_IMAGE_COLORS.darkBlue,
      }}
    >
      {host}
    </div>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 16,
      }}
    >
      {sets.map((set) => (
        <img
          key={set}
          src={set}
          alt=""
          style={{
            height:
              sets.length > 1
                ? SHARE_IMAGE_FUNDING_STACKED_HEIGHT
                : SHARE_IMAGE_FUNDING_HEIGHT,
          }}
        />
      ))}
    </div>
  </div>
);
