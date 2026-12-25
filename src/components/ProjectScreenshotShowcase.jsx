import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

/**
 * Displays real mobile app screenshots in a crisp, Apple-inspired
 * fanned dark-glass phone gallery with interactive lightbox preview.
 */
export function ProjectScreenshotShowcase({ project }) {
  const shots = project.screenshots || [];
  const [activeIndex, setActiveIndex] = useState(1 < shots.length ? 1 : 0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const count = shots.length;
  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % count);
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + count) % count);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, count]);

  if (!count) return null;

  const activeShot = shots[activeIndex];
  const screenImgClass =
    project.screenshotCrop === 'study'
      ? 'phone-screen-img phone-screen-img--study-clean'
      : 'phone-screen-img';

  return (
    <>
      <div className="phone-stage">
        <div className="phone-stage-glow" aria-hidden="true" />

        <div className="phone-fan">
          {count > 1 && (
            <button
              type="button"
              className="phone-frame phone-frame--side phone-frame--left"
              onClick={() => setActiveIndex(prevIndex)}
              aria-label={`Show previous screenshot: ${shots[prevIndex].caption}`}
            >
              <div className="phone-screen">
                <img
                  src={shots[prevIndex].src}
                  alt={shots[prevIndex].alt}
                  className={screenImgClass}
                  loading="lazy"
                />
              </div>
            </button>
          )}

          <button
            type="button"
            className="phone-frame phone-frame--center"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open full screenshot gallery: ${activeShot.caption}`}
          >
            <div className="phone-screen">
              <img
                src={activeShot.src}
                alt={activeShot.alt}
                className={screenImgClass}
              />
            </div>
            <span className="phone-expand-badge" aria-hidden="true">
              <Expand size={13} />
            </span>
          </button>

          {count > 2 && (
            <button
              type="button"
              className="phone-frame phone-frame--side phone-frame--right"
              onClick={() => setActiveIndex(nextIndex)}
              aria-label={`Show next screenshot: ${shots[nextIndex].caption}`}
            >
              <div className="phone-screen">
                <img
                  src={shots[nextIndex].src}
                  alt={shots[nextIndex].alt}
                  className={screenImgClass}
                  loading="lazy"
                />
              </div>
            </button>
          )}
        </div>

        {/* Minimal indicator dots inside showcase */}
        {count > 1 && (
          <div className="phone-dots" role="tablist" aria-label={`${project.title} screenshots`}>
            {shots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={shot.caption}
                className={`phone-dot ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Full-size Screenshot Gallery Lightbox (portaled to body for true viewport centering) */}
      {lightboxOpen &&
        createPortal(
          <div
            className="modal-backdrop"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxOpen(false);
            }}
          >
            <div
              className="modal-dialog modal-dialog--gallery"
              role="dialog"
              aria-modal="true"
              aria-label={`${project.title} screenshot gallery`}
            >
              <div className="modal-header">
                <div className="modal-header-title">
                  <div>
                    <h2 className="modal-title">{project.title}</h2>
                    <p className="modal-subtitle">
                      {activeShot.caption} ({activeIndex + 1} / {count})
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close screenshot gallery"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="modal-body gallery-body">
                <button
                  type="button"
                  className="gallery-nav-btn"
                  onClick={() => setActiveIndex(prevIndex)}
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>

                <div className="gallery-image-wrap">
                  <img
                    src={activeShot.src}
                    alt={activeShot.alt}
                    className="gallery-image"
                  />
                </div>

                <button
                  type="button"
                  className="gallery-nav-btn"
                  onClick={() => setActiveIndex(nextIndex)}
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="gallery-thumbs" aria-label="Choose screenshot">
                {shots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    className={`gallery-thumb ${idx === activeIndex ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={shot.caption}
                  >
                    <img src={shot.src} alt="" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
