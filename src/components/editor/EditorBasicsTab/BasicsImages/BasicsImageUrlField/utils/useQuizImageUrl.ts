import { type SyntheticEvent, useState } from "react";
import { QUIZ_IMAGE_URL_MIME } from "@/constants/quiz-draft";
import { readQuizImageAddress } from "@/utils/editor/readQuizImageAddress";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { removeQuizImage } from "@/utils/quiz-draft/operations/removeQuizImage";
import { setQuizImage } from "@/utils/quiz-draft/operations/setQuizImage";
import { isQuizLogoAddress } from "@/utils/quiz-logo/isQuizLogoAddress";

const REMOTE_PREFIX = "https://";
const LOGO_KEY = "image.logo";

// One image of the quiz (`image.banner`, `image.logo`) as an admin sets it:
// the address typed, the problem with it, and the image it shows. The draft
// holds the image only once the address has loaded as one; an address that
// is refused, is not an SVG where the logo is asked for, does not load or is
// cleared takes the image away.
export const useQuizImageUrl = (key: string) => {
  const { draft, apply } = useEditorDraft();
  const assetId = draft.config.find((pair) => pair.key === key)?.value;
  const asset = draft.assets.find(({ id }) => id === assetId);
  const isRemote = asset?.uri.startsWith(REMOTE_PREFIX) ?? false;
  const [text, setText] = useState(isRemote ? (asset?.uri ?? "") : "");
  const [failedAddress, setFailedAddress] = useState<string>();
  const parsed = readQuizImageAddress(text);
  const isNotSvg =
    key === LOGO_KEY &&
    parsed.kind === "https" &&
    !isQuizLogoAddress(parsed.address);
  const address =
    parsed.kind === "https" && !isNotSvg ? parsed.address : undefined;
  const hasFailed = address !== undefined && failedAddress === address;

  const drop = () => {
    if (asset) apply((each) => removeQuizImage(each, key));
  };

  return {
    text,
    // a stored file that the browser keeps and the API never gets
    isNotUploaded: asset !== undefined && !isRemote && text === "",
    problem:
      parsed.kind === "not-https"
        ? ("not-https" as const)
        : isNotSvg
          ? ("not-svg" as const)
          : hasFailed
            ? ("unloadable" as const)
            : undefined,
    previewUrl: address !== undefined && !hasFailed ? address : undefined,
    change: (value: string) => {
      setText(value);
      const next = readQuizImageAddress(value);

      if (
        next.kind !== "https" ||
        (key === LOGO_KEY && !isQuizLogoAddress(next.address))
      )
        drop();
    },
    onLoad: (event: SyntheticEvent<HTMLImageElement>) => {
      const { naturalWidth, naturalHeight } = event.currentTarget;

      if (address === undefined || (isRemote && asset?.uri === address)) return;
      apply((each) =>
        setQuizImage(each, key, {
          id: createDraftId(),
          uri: address,
          mime: QUIZ_IMAGE_URL_MIME,
          width: Math.max(naturalWidth, 1),
          height: Math.max(naturalHeight, 1),
        }),
      );
    },
    onError: () => {
      if (address === undefined) return;
      setFailedAddress(address);
      drop();
    },
  };
};
