import eduLogo from "@/assets/icons/edu-logo.svg";

// The sub-brand after the myPolitics logo in the header of the /edu pages,
// as the Sejmownik app's header lockup draws its own: a vertical dash with
// 12 px at its sides, then the sub-brand's wordmark at the logo's height.
// Decorative - the link around the lockup carries the name.
export const HeaderSubBrand = () => (
  <span className="flex items-center" aria-hidden="true">
    <span className="flex items-center px-3">
      <span className="h-4 w-px bg-gi-primary/25" />
    </span>
    <img src={eduLogo} alt="" className="h-6 w-auto" />
  </span>
);
