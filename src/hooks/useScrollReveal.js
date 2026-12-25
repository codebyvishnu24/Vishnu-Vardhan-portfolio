import { useEffect, useRef, useState } from 'react';

/**
 * Triggers a smooth one-time reveal when an element enters the viewport.
 */
export function useScrollReveal({ threshold = 0.14, rootMargin = '0px 0px -48px 0px' } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Respect reduced motion preferences immediately.
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const revealIfInView = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= vh * 0.94 && rect.bottom >= 0) {
        setIsVisible(true);
        return true;
      }
      if (rect.bottom < 0) {
        // Already scrolled past (e.g. deep anchor jump) — reveal cleanly
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInView()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);

    const onScrollFallback = () => {
      if (revealIfInView()) {
        observer.unobserve(node);
        window.removeEventListener('scroll', onScrollFallback);
      }
    };

    window.addEventListener('scroll', onScrollFallback, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollFallback);
    };
  }, [threshold, rootMargin]);

  return { ref, isVisible };
}

/**
 * Tracks the currently active section ID while scrolling for navbar highlighting.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Ensure scroll extremes (very top / very bottom) always highlight cleanly.
    const handleScrollBounds = () => {
      if (window.scrollY < 100) {
        setActiveId(sectionIds[0] || 'home');
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
      }
    };

    window.addEventListener('scroll', handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
    };
  }, [sectionIds]);

  return activeId;
}
