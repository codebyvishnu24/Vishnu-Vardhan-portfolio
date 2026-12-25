import React from 'react';
import { Sparkles } from 'lucide-react';

/**
 * Razor-sharp coded UI concept previews used when no custom screenshot image
 * is supplied in `src/data/portfolioData.js`.
 */
export function ProjectShowcaseVisual({ type }) {
  if (type === 'expenso') {
    return (
      <div className="showcase" aria-hidden="true">
        <div className="showcase-window">
          <div className="showcase-topbar">
            <div className="showcase-dots">
              <span />
              <span />
              <span />
            </div>
            <span className="showcase-label">EXPENSO AI · WORKSPACE</span>
          </div>

          <div className="expenso-metrics">
            <div className="expenso-stat">
              <div className="expenso-stat-label">Expenses</div>
              <div className="expenso-stat-bar expenso-stat-bar--blue" />
            </div>
            <div className="expenso-stat">
              <div className="expenso-stat-label">Categories</div>
              <div className="expenso-stat-bar expenso-stat-bar--silver" />
            </div>
            <div className="expenso-stat">
              <div className="expenso-stat-label">Insights</div>
              <div className="expenso-stat-bar expenso-stat-bar--green" />
            </div>
          </div>

          <div className="expenso-chart-box">
            <svg viewBox="0 0 360 72" width="100%" height="58" fill="none">
              <defs>
                <linearGradient id="expensoArea" x1="0" y1="0" x2="0" y2="72" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2997FF" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#2997FF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="expensoStroke" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2997FF" />
                  <stop offset="100%" stopColor="#64D2FF" />
                </linearGradient>
              </defs>
              <line x1="0" y1="22" x2="360" y2="22" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
              <line x1="0" y1="48" x2="360" y2="48" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
              <path
                d="M0 54 C40 46, 56 26, 98 30 C140 34, 162 16, 208 24 C252 32, 274 14, 316 18 C338 20, 350 14, 360 10 L360 72 L0 72 Z"
                fill="url(#expensoArea)"
              />
              <path
                d="M0 54 C40 46, 56 26, 98 30 C140 34, 162 16, 208 24 C252 32, 274 14, 316 18 C338 20, 350 14, 360 10"
                stroke="url(#expensoStroke)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="208" cy="24" r="4" fill="#64D2FF" />
              <circle cx="208" cy="24" r="8" fill="#64D2FF" fillOpacity="0.2" />
            </svg>
          </div>

          <div className="expenso-rows">
            <div className="expenso-row">
              <div className="expenso-row-left">
                <span className="expenso-row-dot" />
                <span className="expenso-row-line" />
              </div>
              <span className="expenso-row-pill" />
            </div>
            <div className="expenso-row">
              <div className="expenso-row-left">
                <span className="expenso-row-dot expenso-row-dot--cyan" />
                <span className="expenso-row-line expenso-row-line--short" />
              </div>
              <span className="expenso-row-pill" />
            </div>
            <div className="expenso-row">
              <div className="expenso-row-left">
                <span className="expenso-row-dot expenso-row-dot--amber" />
                <span className="expenso-row-line" />
              </div>
              <span className="expenso-row-pill" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="showcase showcase--cyan" aria-hidden="true">
      <div className="showcase-window">
        <div className="showcase-topbar">
          <div className="showcase-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="showcase-label">AI STUDY AGENT · UI/UX</span>
        </div>

        <div className="study-layout">
          <div className="study-sidebar">
            <div className="study-nav-item study-nav-item--active" />
            <div className="study-nav-item" style={{ width: '80%' }} />
            <div className="study-nav-item" style={{ width: '68%' }} />
            <div className="study-nav-item" style={{ width: '86%', marginTop: 'auto' }} />
            <div className="study-nav-item" style={{ width: '60%' }} />
          </div>

          <div className="study-main">
            <div className="study-prompt">
              <div className="study-line" style={{ width: '88%' }} />
              <div className="study-line study-line--dim" />
            </div>

            <div className="study-cards">
              <div className="study-mini-card">
                <div className="study-ring" />
                <div className="study-mini-lines">
                  <div className="study-line" style={{ width: '90%' }} />
                  <div className="study-line study-line--dim" />
                </div>
              </div>
              <div className="study-mini-card">
                <div className="study-ring study-ring--two" />
                <div className="study-mini-lines">
                  <div className="study-line" style={{ width: '84%' }} />
                  <div className="study-line study-line--dim" />
                </div>
              </div>
            </div>

            <div className="study-response">
              <div className="study-spark">
                <Sparkles size={11} />
              </div>
              <div className="study-mini-lines">
                <div className="study-line" style={{ width: '92%' }} />
                <div className="study-line study-line--dim" style={{ width: '64%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
