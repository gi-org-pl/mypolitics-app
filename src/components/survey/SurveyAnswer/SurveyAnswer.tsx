import { useRef } from "react";
import { twMerge } from "tailwind-merge";

import { SurveyAnswerShortcut } from "@/components/survey/SurveyAnswerShortcut/SurveyAnswerShortcut";
import { isMotionReduced } from "@/utils/motion/isMotionReduced";

import {
  ANSWER_TYPE_CONFIG,
  CLICK_ANIMATION_MS,
  DISABLED_FADE_CLASS_NAME,
} from "./SurveyAnswer.constants";
import type { SurveyAnswerProps } from "./SurveyAnswer.types";
import { useClickAnimation } from "./utils/useClickAnimation";

export function SurveyAnswer({
  title,
  type,
  step,
  onClick,
  isDisabled = false,
  isSelected = false,
  shortcut,
  isShortcutShown = false,
  icon,
  radio,
}: SurveyAnswerProps) {
  const {
    buttonRef,
    iconRef,
    style,
    triggerAnimation,
    animationPhase,
    handleRippleTransitionEnd,
  } = useClickAnimation([title, type, isSelected]);

  // A press is passed on after a moment, and until then no other one is taken:
  // under reduced motion there is no ripple to hold it off.
  const isPassingOnRef = useRef(false);

  const configKey =
    type === "custom-selectable"
      ? isSelected
        ? "custom-selectable-selected"
        : "custom-selectable-unselected"
      : type;

  const { bgClass, textClass, iconName } = ANSWER_TYPE_CONFIG[configKey];
  const { rippleColor } = ANSWER_TYPE_CONFIG[step ?? configKey];

  const handleClick = () => {
    if (isDisabled || animationPhase || isPassingOnRef.current) return;
    if (rippleColor && !isSelected) {
      isPassingOnRef.current = true;
      if (!isMotionReduced()) triggerAnimation();
      setTimeout(() => {
        isPassingOnRef.current = false;
        onClick?.();
      }, CLICK_ANIMATION_MS);
    } else {
      onClick?.();
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      disabled={isDisabled}
      aria-keyshortcuts={shortcut === undefined ? undefined : String(shortcut)}
      aria-pressed={
        (type === "custom-selectable" || isSelected) && !radio
          ? isSelected
          : undefined
      }
      role={radio ? "radio" : undefined}
      aria-checked={radio?.isChecked}
      tabIndex={radio && !radio.isFocusable ? -1 : undefined}
      onClick={handleClick}
      style={style}
      data-answer-type={step ?? type}
      className={twMerge(
        "relative flex min-h-14 w-full cursor-pointer items-center gap-3 overflow-hidden rounded-3xl border p-[15px] text-left transition-colors select-none enabled:hover:bg-gi-ash disabled:cursor-default",
        "font-roboto text-base font-bold",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gi-primary",
        bgClass,
        textClass,
        isSelected
          ? "border-gi-dark-gray"
          : "border-gi-dark-ash data-armed:border-gi-dark-gray",
        animationPhase && "pointer-events-none",
      )}
    >
      {rippleColor && (
        <span
          aria-hidden="true"
          data-testid="survey-answer-ripple"
          className="absolute inset-0"
          onTransitionEnd={handleRippleTransitionEnd}
          style={{
            backgroundColor: rippleColor,
            clipPath:
              animationPhase === "expanding"
                ? "circle(var(--size) at var(--cx) var(--cy))"
                : "circle(calc(var(--size) * var(--answer-fill, 0)) at var(--cx) var(--cy))",
            transition:
              animationPhase === "expanding"
                ? `clip-path ${CLICK_ANIMATION_MS}ms ease-out`
                : animationPhase === "fading"
                  ? `clip-path ${CLICK_ANIMATION_MS}ms ease-in`
                  : "none",
          }}
        />
      )}

      <span
        ref={iconRef}
        className={twMerge(
          "relative z-10 flex h-6 w-6 shrink-0 items-center justify-center",
          icon !== undefined && "-my-1 size-8",
        )}
      >
        {icon ?? (
          <img
            src={iconName}
            alt=""
            className={twMerge(
              `h-6 w-6 ${DISABLED_FADE_CLASS_NAME}`,
              isDisabled && "opacity-50 saturate-0",
            )}
          />
        )}
      </span>
      <span
        className={twMerge(
          `relative z-10 min-w-0 grow wrap-break-word leading-[19px] ${DISABLED_FADE_CLASS_NAME}`,
          isDisabled && "opacity-50",
        )}
      >
        {title}
      </span>
      {isShortcutShown && shortcut !== undefined && (
        <SurveyAnswerShortcut label={shortcut} />
      )}
    </button>
  );
}
