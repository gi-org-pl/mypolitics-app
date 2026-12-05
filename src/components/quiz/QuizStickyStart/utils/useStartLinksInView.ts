import { useEffect, useState } from "react";

// Whether one of the page's watched start links is on screen. The links are
// found once the page is drawn; where the browser cannot tell, none is.
export const useStartLinksInView = (attribute: string): boolean => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
      }

      setIsInView(visible.size > 0);
    });

    for (const link of document.querySelectorAll(`[${attribute}]`)) {
      observer.observe(link);
    }

    return () => observer.disconnect();
  }, [attribute]);

  return isInView;
};
