import React, { useEffect } from 'react';
import { Download, ExternalLink, FileText, Image as ImageIcon, X } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';

export function AssetPreviewModal() {
  const { assetPreview, closeAssetPreview } = useProfile();

  useEffect(() => {
    if (!assetPreview) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeAssetPreview();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [assetPreview, closeAssetPreview]);

  if (!assetPreview) return null;

  const isResume = assetPreview.type === 'resume';

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAssetPreview();
      }}
    >
      <div
        className={`modal-dialog ${isResume ? 'modal-dialog--wide' : 'modal-dialog--media'}`}
        role="dialog"
        aria-modal="true"
        aria-label={assetPreview.title}
      >
        <div className="modal-header">
          <div className="modal-header-title">
            <span className="modal-header-icon" aria-hidden="true">
              {isResume ? <FileText size={18} /> : <ImageIcon size={18} />}
            </span>
            <div>
              <h2 className="modal-title">{assetPreview.title}</h2>
              <p className="modal-subtitle">
                {isResume ? 'PDF Resume Preview' : 'Full-size profile picture preview'}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={closeAssetPreview}
            aria-label="Close preview"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body asset-preview-body">
          {isResume ? (
            <div className="pdf-preview-frame-wrap">
              <object
                data={assetPreview.url}
                type="application/pdf"
                aria-label={assetPreview.title}
                className="pdf-preview-frame"
              >
                <div
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.85rem',
                    padding: '2rem',
                    textAlign: 'center',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <FileText size={32} aria-hidden="true" />
                  <p>Inline PDF preview is unavailable in this browser view.</p>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-tertiary)' }}>
                    Use <strong>Open in New Tab</strong> or <strong>Download PDF</strong> below.
                  </p>
                </div>
              </object>
            </div>
          ) : (
            <div className="image-preview-wrap">
              <img
                src={assetPreview.url}
                alt={assetPreview.title}
                className="image-preview-img"
              />
            </div>
          )}
        </div>

        <div className="modal-footer">
          <a
            href={assetPreview.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <ExternalLink size={15} aria-hidden="true" />
            <span>Open in New Tab</span>
          </a>

          <a
            href={assetPreview.url}
            download={assetPreview.fileName || (isResume ? 'Resume.pdf' : 'profile.jpg')}
            className="btn btn-primary btn-sm"
          >
            <Download size={15} aria-hidden="true" />
            <span>{isResume ? 'Download PDF' : 'Download Image'}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
