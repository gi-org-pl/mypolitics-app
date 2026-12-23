// The field: a dark surface with a 16 px corner and 16 px around its content,
// which is stacked from the top and centred. It is as tall as a full stack of
// eight one-row lines, so the card keeps its height while the lines arrive;
// lines that wrap make it taller, smoothly (the component says how).
export const FIELD_CLASS_NAME =
  "relative isolate flex min-h-106.25 w-full flex-col items-center overflow-hidden rounded-2xl bg-gi-dark-primary p-4";

// The drift of the rings: the length they have moved outwards grows by one
// step between two rings, which gives the starting picture again. The length
// is the custom property `--survey-rings-shift`, which the stylesheet of the
// app makes known to the browser as a length. Where it is not known as one,
// it jumps by the whole step half way through - the same picture - so the
// rings simply stand still.
export const RINGS_KEYFRAMES = `
  @keyframes survey-rings-drift {
    to {
      --survey-rings-shift: 45px;
    }
  }
`;

// While a run is under way the rings drift outwards without end, one step in
// 3 seconds. Under reduced motion they stand still.
export const RINGS_DRIFT_CLASS_NAME =
  "animate-[survey-rings-drift_3s_linear_infinite] motion-reduce:animate-none";
