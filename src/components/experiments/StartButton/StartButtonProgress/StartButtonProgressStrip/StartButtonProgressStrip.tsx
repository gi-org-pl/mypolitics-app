import {
  SEGMENTS,
  STRIP_CLASS_NAME,
  STRIP_SEGMENT_CLASS_NAME,
} from "../StartButtonProgress.constants";

// The thin bar of six segments in the quiz colours under the word of the
// pill, which fill one after another while it is pointed at or focused.
export const StartButtonProgressStrip = () => (
  <span aria-hidden="true" className={STRIP_CLASS_NAME}>
    {SEGMENTS.map(({ color, delay }) => (
      <span
        key={color}
        className={`${STRIP_SEGMENT_CLASS_NAME} ${color} ${delay}`}
      />
    ))}
  </span>
);
