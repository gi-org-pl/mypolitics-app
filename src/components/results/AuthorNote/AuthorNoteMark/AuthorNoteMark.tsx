import speechBubbleIcon from "@/assets/icons/speech-bubble.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { useUrlFailure } from "@/utils/url/useUrlFailure";

interface AuthorNoteMarkProps {
  imageUrl?: string;
}

// The mark beside the author's words: their picture or the logo of the quiz,
// and a speech bubble where there is none or it does not load.
export const AuthorNoteMark = ({ imageUrl }: AuthorNoteMarkProps) => {
  const { hasFailed, markFailed } = useUrlFailure(imageUrl);

  return (
    <span
      aria-hidden="true"
      className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gi-primary text-white"
    >
      {imageUrl && !hasFailed ? (
        <img
          src={imageUrl}
          alt=""
          onError={markFailed}
          className="size-full bg-white object-cover"
        />
      ) : (
        <span
          className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain`}
          style={getIconMaskStyle(speechBubbleIcon)}
        />
      )}
    </span>
  );
};
