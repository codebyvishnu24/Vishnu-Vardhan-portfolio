import React, { useEffect, useRef } from 'react';

/**
 * Lightweight, 60fps scroll choreography engine:
 * - Updates `--scroll-progress` (0..1) and `--scroll-y` (px) on `:root` via rAF
 * - Drives subtle Hero exit parallax & Ambient orb depth without React re-renders
 * - Drives fanned phone spread `--fan-spread` (-1..1) on project showcases
 * - Renders an ultra-thin glowing Apple-style progress rail across the viewport top
 */
export function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const root = document.documentElement;
    let rafId = null;

    const update = () => {
      rafId = null;
      const scrollY = window.scrollY || 0;
      const docHeight =
        Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(scrollY / docHeight, 0), 1);

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }

      if (prefersReduced) {
        root.style.setProperty('--scroll-y', '0');
        root.style.setProperty('--hero-exit', '0');
        root.style.setProperty('--scroll-progress', String(progress));
        return;
      }

      const heroExit = Math.min(Math.max(scrollY / Math.max(window.innerHeight * 0.85, 420), 0), 1);
      root.style.setProperty('--scroll-y', String(scrollY));
      root.style.setProperty('--hero-exit', heroExit.toFixed(4));
      root.style.setProperty('--scroll-progress', progress.toFixed(4));

      // Per-project scroll progress drives subtle fanned phone parallax spread
      const stages = document.querySelectorAll('.phone-stage');
      const vh = window.innerHeight || 1;
      stages.forEach((stage) => {
        const rect = stage.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        stage.style.setProperty('--fan-p', clamped.toFixed(4));
      });
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    // Specular cursor spotlight on elevated cards (fine pointers only)
    const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const handlePointerMove = (e) => {
      const card = e.target.closest?.(
        '.project-card, .skill-group-card, .pillar-card, .education-card, .resume-panel, .about-profile-card'
      );
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    if (canHover) {
      document.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (canHover) {
        document.removeEventListener('pointermove', handlePointerMove);
      }
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div ref={barRef} className="scroll-progress-bar" />
    </div>
  );
}
