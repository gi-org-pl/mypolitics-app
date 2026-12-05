// The typography of a legal text. Its HTML is built from Markdown when the
// app is built, so each element is styled from the container. The text keeps
// to about 70 characters a line; a long address breaks instead of making the
// page scroll sideways. A heading leaves a little room above it when its
// anchor brings it to the top of the window. The links get the keyboard
// outline of the app (`FOCUS_CLASS_NAME`), written out for the links inside,
// so that Tailwind finds every class.
export const LEGAL_DOCUMENT_BODY_CLASS_NAME = [
  "w-full max-w-[70ch] text-base leading-relaxed wrap-break-word",
  "[&>:first-child]:mt-0",
  "[&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:scroll-mt-6 [&_h2]:font-(family-name:--font-family-poppins) [&_h2]:text-xl [&_h2]:leading-tight [&_h2]:font-bold md:[&_h2]:text-2xl",
  "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:scroll-mt-6 [&_h3]:text-lg [&_h3]:leading-tight [&_h3]:font-bold",
  "[&_p]:my-4",
  "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul_ul]:my-2 [&_ul_ul]:list-[circle]",
  "[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-2",
  "[&_em]:italic [&_strong]:font-bold",
  "[&_a]:rounded-sm [&_a]:underline",
  "[&_a:focus-visible]:ring-0 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-solid [&_a:focus-visible]:outline-gi-primary",
  "[&_table]:my-4 [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_table]:leading-normal",
  "[&_th]:border [&_th]:border-[#d4e1e4] [&_th]:bg-gi-light-gray [&_th]:p-2 [&_th]:text-left [&_th]:align-top [&_th]:font-bold",
  "[&_td]:border [&_td]:border-[#d4e1e4] [&_td]:p-2 [&_td]:align-top",
].join(" ");
