import {
  ARC_CLASS_NAME,
  ARC_DASH_ARRAY,
  ARC_START_DEGREES,
  RING_CLASS_NAME,
  RING_RADIUS,
  RING_SIZE,
  RING_STROKE_WIDTH,
  SEGMENTS,
} from "../StartButtonProgress.constants";

const CENTRE = RING_SIZE / 2;

// The ring of six arcs in the quiz colours around the round button, which
// light up one after another while it is pointed at or focused.
export const StartButtonProgressRing = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
    className={RING_CLASS_NAME}
  >
    {SEGMENTS.map(({ color, delay }, index) => (
      <circle
        key={color}
        cx={CENTRE}
        cy={CENTRE}
        r={RING_RADIUS}
        pathLength={360}
        strokeWidth={RING_STROKE_WIDTH}
        strokeLinecap="round"
        strokeDasharray={ARC_DASH_ARRAY}
        transform={`rotate(${ARC_START_DEGREES + index * 60} ${CENTRE} ${CENTRE})`}
        className={`${ARC_CLASS_NAME} ${color} ${delay}`}
      />
    ))}
  </svg>
);
