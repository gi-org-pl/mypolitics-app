interface NavigatorWithHints extends Navigator {
  userAgentData?: { platform?: string };
}

// Whether the keyboard has a Command key where others have Ctrl. The client
// hint is asked first; the older `platform` answers where there is none.
export const isApplePlatform = (): boolean => {
  const { userAgentData, platform }: NavigatorWithHints = navigator;

  return /mac|iphone|ipad/i.test(userAgentData?.platform || platform);
};
