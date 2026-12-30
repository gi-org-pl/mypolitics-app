import type { EduMaterialsPreviewPageProps } from "./EduMaterialsPreviewPage.types";

// The first page of a material as it is in the file, in the A4 proportion
// with a soft shadow.
export const EduMaterialsPreviewPage = ({
  src,
  alt,
}: EduMaterialsPreviewPageProps) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    decoding="async"
    className="aspect-[210/297] w-full max-w-90 rounded-md bg-white object-cover object-top shadow-lg ring-1 ring-gi-primary/10"
  />
);
