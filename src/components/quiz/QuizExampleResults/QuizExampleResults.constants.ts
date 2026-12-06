// The widths below the tablet breakpoint (md, 768 px).
export const PHONE_MEDIA_QUERY = "(max-width: 767.98px)";

// The examples move on by themselves, one every this long, until the person
// picks one (the owner's feedback, #606).
export const EXAMPLE_ADVANCE_MS = 4500;

// A new example comes in: it fades in and rises a little, while the box
// around it changes its height smoothly. The keyframes travel with the
// section: they belong to this animation alone.
export const EXAMPLE_ENTER_KEYFRAMES = `
  @keyframes quiz-example-enter {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
export const EXAMPLE_ENTER_CLASS_NAME =
  "w-full animate-[quiz-example-enter_400ms_ease-out] motion-reduce:animate-none";
