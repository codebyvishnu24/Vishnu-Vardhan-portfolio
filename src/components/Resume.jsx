import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Trash2,
  Upload,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useProfile } from '../context/ProfileContext';
import { formatBytes, validateResumeFile } from '../utils/profileStorage';
import { Reveal } from './Reveal';

export function Resume() {
  const { resume, settings } = portfolioData;
  const showEditControls = Boolean(settings?.showEditControls);
  const { profile, resumeUrl, savePartialAsset, openResumePreview } = useProfile();

  const fileInputRef = useRef(null);
  const [uploadError, setUploadError] = useState('');

  const handleUploadResume = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const err = await validateResumeFile(file);
    if (err) {
      setUploadError(err);
      return;
    }

    setUploadError('');
    await savePartialAsset(
      {
        resumeMode: 'custom',
        resumeFileName: file.name,
        resumeFileSize: file.size,
        resumeUpdatedAt: `Uploaded ${new Date().toLocaleDateString()}`,
        resumeBlob: file,
      },
      'Resume PDF uploaded and saved persistently.'
    );
  };

  const handleRemoveResume = async () => {
    setUploadError('');
    await savePartialAsset(
      {
        resumeMode: 'none',
        resumeFileName: '',
        resumeFileSize: 0,
        resumeUpdatedAt: '',
        resumeBlob: null,
      },
      'Resume removed. Upload a new PDF anytime.'
    );
  };

  return (
    <section id="resume" className="section" aria-labelledby="resume-heading">
      <div className="container">
        <Reveal variant="scale-in" className="resume-panel">
          <div>
            <p className="eyebrow">{resume.eyebrow}</p>
            <h2 id="resume-heading" className="resume-title">
              {resume.title}
            </h2>
            <p className="resume-desc">{resume.description}</p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="sr-only"
              onChange={handleUploadResume}
            />

            <div className="resume-actions">
              {resumeUrl ? (
                <>
                  <a
                    href={resumeUrl}
                    download={profile.resumeFileName || 'Resume.pdf'}
                    className="btn btn-primary"
                  >
                    <Download size={17} aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => openResumePreview()}
                  >
                    <Eye size={16} aria-hidden="true" />
                    <span>Preview Resume</span>
                  </button>

                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>Open Tab</span>
                  </a>
                </>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={17} aria-hidden="true" />
                  <span>Upload Resume (PDF)</span>
                </button>
              )}
            </div>

            {showEditControls && (
              <div className="resume-manage-bar">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={14} aria-hidden="true" />
                  <span>{resumeUrl ? 'Replace Resume' : 'Upload Resume'}</span>
                </button>

                {resumeUrl && (
                  <button
                    type="button"
                    className="btn btn-danger-ghost btn-sm"
                    onClick={handleRemoveResume}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    <span>Remove Resume</span>
                  </button>
                )}
              </div>
            )}

            {uploadError && (
              <p className="form-error inline-error" style={{ marginTop: '0.7rem' }} role="alert">
                <AlertCircle size={14} aria-hidden="true" />
                <span>{uploadError}</span>
              </p>
            )}

            <p className="resume-note">
              {showEditControls
                ? profile.resumeMode === 'custom'
                  ? 'Stored persistently in browser IndexedDB (PDF · max 10 MB).'
                  : 'Accepts PDF format up to 10 MB. Upload anytime to replace the default resume.'
                : 'Single-page ATS-friendly PDF resume · verified details only.'}
            </p>
          </div>

          <div className="resume-preview-card" aria-label="Resume contents summary">
            <div className="resume-preview-header">
              <div className="icon-box" aria-hidden="true">
                <FileText size={20} />
              </div>
              <div>
                <p className="resume-preview-title">
                  {resumeUrl ? profile.resumeFileName : 'No resume attached'}
                </p>
                <p className="resume-preview-sub">
                  {resumeUrl
                    ? `${profile.resumeUpdatedAt || 'Ready to download'}${
                        profile.resumeFileSize ? ` · ${formatBytes(profile.resumeFileSize)}` : ''
                      }`
                    : 'Upload a PDF to enable preview & download'}
                </p>
              </div>
            </div>

            <ul className="resume-checklist stagger-grid">
              {resume.includedSections.map((section) => (
                <li key={section}>
                  <Check size={15} aria-hidden="true" />
                  <span>{section}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
