// The ring artwork of the dark surfaces a result is announced on - the wait
// for it and its short card - drawn in CSS: bands 22.5 px wide, 45 px from
// one to the next, around a centre near the top left corner, fading with the
// distance from it. The bands are a repeating gradient in the colour of the
// element - a neutral grey, which over the dark surface gives the grey of the
// artwork - that starts one step before the drift, so that a drift of a whole
// step gives the starting picture again. The fade is a mask, which stays
// where it is.
export const RINGS_CLASS_NAME =
  "pointer-events-none absolute inset-0 -z-10 text-neutral-500 bg-[repeating-radial-gradient(circle_at_38px_49px,currentColor_calc(var(--survey-rings-shift,0px)-45px),currentColor_calc(var(--survey-rings-shift,0px)-23px),transparent_calc(var(--survey-rings-shift,0px)-22px),transparent_calc(var(--survey-rings-shift,0px)-1px),currentColor_var(--survey-rings-shift,0px))] mask-[radial-gradient(circle_at_38px_49px,rgb(0_0_0/0.55),rgb(0_0_0/0.4)_150px,rgb(0_0_0/0.24)_420px)]";
