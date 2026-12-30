import { Avatar } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import type { CSSProperties } from "react";
import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";
import {
  AXIS_LINE_BACKGROUND_CLASS_NAME,
  AXIS_LINE_BORDER_CLASS_NAME,
} from "@/constants/axis";
import { HATCH_CLASS_NAME } from "@/constants/hatch";
import {
  AVATAR_IMAGE_FIT_CLASS_NAMES,
  AVATAR_WITHOUT_PLACEHOLDER_CLASS_NAME,
} from "@/constants/image";
import { FILL_CLASS_NAME, MOVE_CLASS_NAME } from "@/constants/motion";
import type { AxisLayout, AxisSideLayout } from "@/types/axis";
import { toAvatarRendererProps } from "@/utils/avatar/toAvatarRendererProps";
import { getAxisLayout } from "@/utils/axis/getAxisLayout";
import { isLightColor } from "@/utils/color/isLightColor";
import { layoutAxisMarkers } from "@/utils/comparison/markers/layoutAxisMarkers";
import { getImageKind } from "@/utils/url/getImageKind";

import { AxisGroupMarker } from "./AxisGroupMarker/AxisGroupMarker";
import { AxisPersonDisc } from "./AxisPersonDisc/AxisPersonDisc";
import {
  GROUP_MARKER_GAP,
  GROUP_MARKER_SIZE,
  LABEL_CLASS_NAME,
} from "./UniversalAxis.constants";
import type { AxisSide, UniversalAxisProps } from "./UniversalAxis.types";
import { UniversalAxisDetails } from "./UniversalAxisDetails/UniversalAxisDetails";
import { UniversalAxisMarkActions } from "./UniversalAxisMarkActions/UniversalAxisMarkActions";
import { getNarrowFillClassName } from "./utils/getNarrowFillClassName";
import { getTextClassName } from "./utils/getTextClassName";
import { placeGroup } from "./utils/placeGroup";
import { uncoverGroupValues } from "./utils/uncoverGroupValues";
import { useGroupDescription } from "./utils/useGroupDescription";
import { useUncoverLateFill } from "./utils/useUncoverLateFill";

const VALUE_CLASS_NAME = "text-xs leading-none font-bold whitespace-nowrap";

const toPercent = (value: number): string => `${value}%`;

const getColorStyle = (color?: string): CSSProperties | undefined =>
  color ? ({ "--axis-color": color } as CSSProperties) : undefined;

const getPositionStyle = (position: number): CSSProperties =>
  ({ "--axis-position": toPercent(position) }) as CSSProperties;

const getBackgroundClassName = (color?: string): string =>
  color ? "bg-(--axis-color)" : "bg-gi-dark-gray";

const renderFill = (
  side: AxisSide,
  entry: AxisSideLayout,
  hasRoomOutside: boolean,
  ref: (element: HTMLDivElement | null) => void,
) => (
  <div
    ref={ref}
    data-testid={`universal-axis-fill-${side}`}
    className={`@container absolute inset-y-0 flex items-center bg-linear-to-r from-black/20 to-black/20 ${FILL_CLASS_NAME} ${
      side === "start" ? "left-0 justify-start" : "right-0 justify-end"
    } ${getBackgroundClassName(entry.color)}`}
    style={{ ...getColorStyle(entry.color), width: toPercent(entry.width) }}
  >
    {entry.valuePlacement === "inside" && (
      <span
        className={`px-4 ${VALUE_CLASS_NAME} ${isLightColor(entry.color) ? "text-gi-dark-primary" : "text-white"} ${getNarrowFillClassName(side, hasRoomOutside, entry.color)}`}
      >
        {entry.displayValue}%
      </span>
    )}
  </div>
);

const renderOutsideValue = (side: AxisSide, entry: AxisSideLayout) => (
  <span
    data-testid={`universal-axis-value-${side}`}
    className={`absolute top-1/2 -translate-y-1/2 ${MOVE_CLASS_NAME} ${VALUE_CLASS_NAME} ${getTextClassName(entry.color)} ${
      side === "start"
        ? "left-[max(calc(var(--axis-position)+4px),16px)]"
        : "right-[max(calc(var(--axis-position)+4px),16px)]"
    }`}
    style={{ ...getColorStyle(entry.color), ...getPositionStyle(entry.width) }}
  >
    {entry.displayValue}%
  </span>
);

const renderCap = (
  side: AxisSide,
  entry: AxisSideLayout,
  hasBorder: boolean,
) => {
  const positionClassName = side === "start" ? "left-0" : "right-0";
  const borderClassName = hasBorder
    ? `border ${AXIS_LINE_BORDER_CLASS_NAME}`
    : "";
  const capClassName = `absolute top-0 size-8 rounded-full ${borderClassName} ${positionClassName} ${getBackgroundClassName(entry.color)}`;

  if (entry.avatar) {
    return (
      <span
        data-testid={`universal-axis-cap-${side}`}
        className={`${capClassName} flex overflow-hidden`}
      >
        <AvatarRenderer
          {...toAvatarRendererProps(entry.avatar)}
          color={entry.color}
          size="fill"
        />
      </span>
    );
  }

  return entry.imageUrl ? (
    <Avatar
      size="small"
      src={entry.imageUrl}
      dataTestId={`universal-axis-cap-${side}`}
      className={`${capClassName} ${AVATAR_WITHOUT_PLACEHOLDER_CLASS_NAME} ${AVATAR_IMAGE_FIT_CLASS_NAMES[getImageKind(entry.imageUrl)]}`}
      style={getColorStyle(entry.color)}
    />
  ) : (
    <div
      data-testid={`universal-axis-cap-${side}`}
      className={capClassName}
      style={getColorStyle(entry.color)}
    />
  );
};

const renderComparison = (
  comparison: NonNullable<AxisLayout["comparison"]>,
) => {
  const imageClassName = `absolute top-[5px] left-[clamp(0px,calc(var(--axis-position)-11px),calc(100%-22px))] size-[22px] rounded-full border border-gi-primary ${MOVE_CLASS_NAME} ${getBackgroundClassName(comparison.color)}`;
  const imageStyle = getColorStyle(comparison.color);

  return (
    <>
      <div
        data-testid="universal-axis-comparison-line"
        className={`absolute inset-y-0 left-[clamp(10.5px,calc(var(--axis-position)-0.5px),calc(100%-11.5px))] w-px bg-gi-primary ${MOVE_CLASS_NAME}`}
      />
      {comparison.isPerson ? (
        <AxisPersonDisc
          color={comparison.color}
          testId="universal-axis-comparison-image"
        />
      ) : comparison.avatar ? (
        <span
          data-testid="universal-axis-comparison-image"
          className={`${imageClassName} flex overflow-hidden`}
          style={imageStyle}
        >
          <AvatarRenderer
            {...toAvatarRendererProps(comparison.avatar)}
            color={comparison.color}
            size="fill"
          />
        </span>
      ) : comparison.imageUrl ? (
        <Avatar
          size="small"
          src={comparison.imageUrl}
          dataTestId="universal-axis-comparison-image"
          className={`${imageClassName} ${AVATAR_WITHOUT_PLACEHOLDER_CLASS_NAME} ${AVATAR_IMAGE_FIT_CLASS_NAMES[getImageKind(comparison.imageUrl)]}`}
          style={imageStyle}
        />
      ) : (
        <div
          data-testid="universal-axis-comparison-image"
          className={imageClassName}
          style={imageStyle}
        />
      )}
    </>
  );
};

export const UniversalAxis = ({
  start,
  end,
  scale,
  comparison,
  marker,
  showValues = true,
  isMasked = false,
  showLabels = false,
  hasDetails = true,
  description,
  group = [],
  markActions,
}: UniversalAxisProps) => {
  const { t } = useLingui();
  const fillRefs = useUncoverLateFill();
  const isGroup = group.length > 0;
  const axisLayout = getAxisLayout({
    start,
    end,
    scale,
    comparison: isGroup ? undefined : comparison,
    marker,
    showValues,
    isMasked,
  });
  const placedGroup = placeGroup(
    group,
    axisLayout.mode === "double-sided",
    scale,
  );
  const groupPositions = layoutAxisMarkers(
    placedGroup.map(({ value }) => value),
    { size: GROUP_MARKER_SIZE, gap: GROUP_MARKER_GAP, min: 0, max: 100 },
  );
  const layout = isGroup
    ? uncoverGroupValues(axisLayout, groupPositions)
    : axisLayout;
  const groupDescription = useGroupDescription(placedGroup, showValues);

  const hasStartAnchor = layout.mode === "empty" || layout.start !== null;
  const hasEndAnchor = layout.end !== null;
  const isDoubleSided = layout.mode === "double-sided";
  const hasRoomOutside = !isDoubleSided && !isGroup && !layout.comparison;

  const laneClassName = `${hasStartAnchor ? "left-5" : "left-0"} ${hasEndAnchor ? "right-5" : "right-0"}`;
  const trackShapeClassName = `absolute top-[5px] h-[22px] overflow-hidden border ${laneClassName} ${hasStartAnchor ? "" : "rounded-l-full"} ${hasEndAnchor ? "" : "rounded-r-full"}`;

  const describeEntry = (entry: AxisSideLayout | null) => {
    if (!entry) return null;

    const { name, displayValue: value } = entry;

    // Without numbers the bar is described by its names alone, and so is a
    // masked bar, whatever `showValues` says.
    if (!showValues || layout.isMasked) return name.trim() === "" ? null : name;

    return entry.hasValue ? t`${name}: ${value}%` : t`${name}: brak wyniku`;
  };
  const describeComparison = (comparisonLayout: AxisLayout["comparison"]) => {
    if (!comparisonLayout) return null;

    const { name, displayValue: value } = comparisonLayout;

    if (!showValues) return name.trim() === "" ? null : t`porównanie z ${name}`;

    return t`porównanie z ${name}: ${value}%`;
  };
  const descriptionParts = [
    describeEntry(layout.start),
    describeEntry(layout.end),
    describeComparison(layout.comparison),
    ...groupDescription,
  ].filter((part) => part !== null);
  const ownDescription =
    descriptionParts.length > 0 ? descriptionParts.join(", ") : t`Brak wyniku`;

  return (
    <div className="relative w-full min-w-0">
      <div
        role="img"
        aria-label={description?.trim() ? description : ownDescription}
        className="w-full min-w-0"
      >
        <div className="relative h-8">
          <div
            data-testid="universal-axis-track"
            className={`${trackShapeClassName} border-gi-primary/30 bg-white`}
          >
            {layout.start?.hasValue &&
              renderFill("start", layout.start, hasRoomOutside, fillRefs.start)}
            {layout.end?.hasValue &&
              renderFill("end", layout.end, hasRoomOutside, fillRefs.end)}
            {layout.start?.valuePlacement === "outside" &&
              renderOutsideValue("start", layout.start)}
            {layout.end?.valuePlacement === "outside" &&
              renderOutsideValue("end", layout.end)}
            {layout.isMasked && (
              <div
                data-testid="universal-axis-mask"
                className={`absolute inset-0 ${HATCH_CLASS_NAME}`}
              />
            )}
          </div>

          {layout.marker !== null && (
            <div className={`absolute inset-y-0 ${laneClassName}`}>
              <div
                data-testid="universal-axis-marker"
                className={`absolute inset-y-0 left-[clamp(0px,calc(var(--axis-position)-0.5px),calc(100%-1px))] w-px ${MOVE_CLASS_NAME} ${AXIS_LINE_BACKGROUND_CLASS_NAME}`}
                style={getPositionStyle(layout.marker)}
              />
            </div>
          )}

          {layout.comparison?.band && (
            <div className={`${trackShapeClassName} border-transparent`}>
              <div
                data-testid="universal-axis-band"
                className={`absolute inset-y-0 ${MOVE_CLASS_NAME} ${HATCH_CLASS_NAME}`}
                style={{
                  left: toPercent(layout.comparison.band.from),
                  width: toPercent(
                    layout.comparison.band.to - layout.comparison.band.from,
                  ),
                }}
              />
            </div>
          )}

          {layout.mode === "empty" && (
            <div
              data-testid="universal-axis-socket"
              className="absolute top-0 left-0 size-8 rounded-full border border-gi-primary/30 bg-white"
            />
          )}
          {layout.start && renderCap("start", layout.start, !isDoubleSided)}
          {layout.end && renderCap("end", layout.end, !isDoubleSided)}

          {isGroup && (
            <div className={`absolute inset-y-0 ${laneClassName}`}>
              {placedGroup.map(({ orientation }, index) => (
                <AxisGroupMarker
                  key={orientation.id}
                  orientation={orientation}
                  position={groupPositions[index]}
                />
              ))}
            </div>
          )}

          {layout.comparison && (
            <div
              className={`absolute inset-y-0 ${laneClassName}`}
              style={getPositionStyle(layout.comparison.position)}
            >
              {renderComparison(layout.comparison)}
            </div>
          )}
        </div>

        {showLabels && (
          <div
            data-testid="universal-axis-labels"
            className={`grid min-h-3 grid-cols-2 gap-x-2 text-xs leading-none font-bold text-gi-primary/50 ${isDoubleSided ? "mt-1" : "mt-2"}`}
          >
            {layout.start && (
              <span
                className={`col-start-1 only:col-span-2 ${LABEL_CLASS_NAME}`}
              >
                {layout.start.name}
              </span>
            )}
            {layout.end && (
              <span className={`col-start-2 text-right ${LABEL_CLASS_NAME}`}>
                {layout.end.name}
              </span>
            )}
          </div>
        )}
      </div>
      {markActions && (
        <UniversalAxisMarkActions
          actions={markActions}
          hasStart={layout.start !== null}
          hasEnd={layout.end !== null}
        />
      )}
      {hasDetails && !markActions && (
        <UniversalAxisDetails
          start={layout.start ? start?.orientation : undefined}
          end={layout.end ? end?.orientation : undefined}
        />
      )}
    </div>
  );
};
