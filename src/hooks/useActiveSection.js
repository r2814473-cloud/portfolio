import { useState, useEffect } from 'react';

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const observers = [];
    const visibleMap = new Map();

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleMap.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });

          let bestId = null;
          let maxRatio = 0;
          visibleMap.forEach((ratio, key) => {
            if (ratio > maxRatio) {
              maxRatio = ratio;
              bestId = key;
            }
          });

          if (bestId && maxRatio > 0) {
            setActiveSection(bestId);
          }
        },
        {
          rootMargin: '-20% 0px -45% 0px',
          threshold: [0, 0.15, 0.35, 0.6],
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [sectionIds]);

  return activeSection;
}
