import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  Check,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Pencil,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { getDefaultProfileState, useProfile } from '../context/ProfileContext';
import {
  formatBytes,
  getMonogram,
  normalizeUrl,
  validateImageFile,
  validateProfileFields,
  validateResumeFile,
} from '../utils/profileStorage';

export function EditProfileModal() {
  const {
    profile,
    isEditOpen,
    closeEditModal,
    saveProfile,
    resetProfile,
    openImagePreview,
    openResumePreview,
  } = useProfile();

  const [draft, setDraft] = useState(profile);
  const [errors, setErrors] = useState({});
  const [imageError, setImageError] = useState('');
  const [resumeError, setResumeError] = useState('');
  const [activeTab, setActiveTab] = useState('edit'); // 'edit' | 'preview'
  const [isSaving, setIsSaving] = useState(false);
  const [isResetConfirm, setIsResetConfirm] = useState(false);

  const imageInputRef = useRef(null);
  const resumeInputRef = useRef(null);
  const draftImgUrlRef = useRef(null);
  const draftResumeUrlRef = useRef(null);

  // Sync draft fresh whenever the dashboard opens
  useEffect(() => {
    if (!isEditOpen) return;
    setDraft(profile);
    setErrors({});
    setImageError('');
    setResumeError('');
    setActiveTab('edit');
    setIsResetConfirm(false);
  }, [isEditOpen, profile]);

  // Escape key & scroll lock while open
  useEffect(() => {
    if (!isEditOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeEditModal();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isEditOpen, closeEditModal]);

  // Manage draft preview object URLs safely
  const draftImageUrl = useMemo(() => {
    if (draftImgUrlRef.current) {
      URL.revokeObjectURL(draftImgUrlRef.current);
      draftImgUrlRef.current = null;
    }
    if (!isEditOpen) return '';
    if (draft.profileImageMode === 'custom' && draft.profileImageBlob instanceof Blob) {
      const url = URL.createObjectURL(draft.profileImageBlob);
      draftImgUrlRef.current = url;
      return url;
    }
    if (draft.profileImageMode === 'default' && portfolioData.personal.profileImage) {
      return portfolioData.personal.profileImage;
    }
    return '';
  }, [isEditOpen, draft.profileImageMode, draft.profileImageBlob]);

  const draftResumeUrl = useMemo(() => {
    if (draftResumeUrlRef.current) {
      URL.revokeObjectURL(draftResumeUrlRef.current);
      draftResumeUrlRef.current = null;
    }
    if (!isEditOpen) return '';
    if (draft.resumeMode === 'custom' && draft.resumeBlob instanceof Blob) {
      const url = URL.createObjectURL(draft.resumeBlob);
      draftResumeUrlRef.current = url;
      return url;
    }
    if (draft.resumeMode === 'default' && portfolioData.resume.filePath) {
      return portfolioData.resume.filePath;
    }
    return '';
  }, [isEditOpen, draft.resumeMode, draft.resumeBlob]);

  useEffect(() => {
    return () => {
      if (draftImgUrlRef.current) URL.revokeObjectURL(draftImgUrlRef.current);
      if (draftResumeUrlRef.current) URL.revokeObjectURL(draftResumeUrlRef.current);
    };
  }, []);

  if (!isEditOpen) return null;

  const draftMonogram = getMonogram(draft.name);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (isResetConfirm) setIsResetConfirm(false);
  };

  const handleImagePick = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const validationErr = validateImageFile(file);
    if (validationErr) {
      setImageError(validationErr);
      return;
    }

    setImageError('');
    setDraft((prev) => ({
      ...prev,
      profileImageMode: 'custom',
      profileImageName: file.name,
      profileImageSize: file.size,
      profileImageBlob: file,
    }));
  };

  const handleRemoveImage = () => {
    setImageError('');
    setDraft((prev) => ({
      ...prev,
      profileImageMode: 'none',
      profileImageName: '',
      profileImageSize: 0,
      profileImageBlob: null,
    }));
  };

  const handleResumePick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const validationErr = await validateResumeFile(file);
    if (validationErr) {
      setResumeError(validationErr);
      return;
    }

    setResumeError('');
    setDraft((prev) => ({
      ...prev,
      resumeMode: 'custom',
      resumeFileName: file.name,
      resumeFileSize: file.size,
      resumeUpdatedAt: `Uploaded ${new Date().toLocaleDateString()}`,
      resumeBlob: file,
    }));
  };

  const handleRemoveResume = () => {
    setResumeError('');
    setDraft((prev) => ({
      ...prev,
      resumeMode: 'none',
      resumeFileName: '',
      resumeFileSize: 0,
      resumeUpdatedAt: '',
      resumeBlob: null,
    }));
  };

  const handleSave = async (e) => {
    e?.preventDefault();
    const validationErrors = validateProfileFields(draft);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setActiveTab('edit');
      return;
    }

    setIsSaving(true);
    const result = await saveProfile(draft);
    setIsSaving(false);
    if (result?.ok) {
      closeEditModal();
    }
  };

  const handleReset = async () => {
    if (!isResetConfirm) {
      setIsResetConfirm(true);
      return;
    }
    setIsSaving(true);
    const defaults = await resetProfile();
    setDraft(defaults || getDefaultProfileState());
    setErrors({});
    setImageError('');
    setResumeError('');
    setIsResetConfirm(false);
    setIsSaving(false);
  };

  const previewGithub = normalizeUrl(draft.github);
  const previewLinkedin = normalizeUrl(draft.linkedin);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeEditModal();
      }}
    >
      <div
        className="modal-dialog modal-dialog--dashboard"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-profile-title"
      >
        {/* Header */}
        <div className="modal-header">
          <div className="modal-header-title">
            <span className="modal-header-icon" aria-hidden="true">
              <Pencil size={18} />
            </span>
            <div>
              <h2 id="edit-profile-title" className="modal-title">
                Edit Profile &amp; Contact
              </h2>
              <p className="modal-subtitle">
                Updates persist automatically across refreshes via browser IndexedDB.
              </p>
            </div>
          </div>

          <div className="modal-header-actions">
            <div className="segmented-tabs" role="tablist" aria-label="Dashboard mode">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'edit'}
                className={`segmented-tab ${activeTab === 'edit' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('edit')}
              >
                <Pencil size={14} aria-hidden="true" />
                <span>Edit Profile</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'preview'}
                className={`segmented-tab ${activeTab === 'preview' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('preview')}
              >
                <Eye size={14} aria-hidden="true" />
                <span>Preview Profile</span>
              </button>
            </div>

            <button
              type="button"
              className="modal-close-btn"
              onClick={closeEditModal}
              aria-label="Close edit profile dashboard"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <form className="modal-form" onSubmit={handleSave} noValidate>
          <div className="modal-body">
            {activeTab === 'edit' ? (
              <div className="editor-grid">
                {/* Profile Picture Manager */}
                <section className="editor-card editor-card--full" aria-label="Profile picture manager">
                  <div className="editor-section-head">
                    <h3 className="editor-section-title">Profile Picture</h3>
                    <span className="editor-hint">JPG, JPEG, PNG, or WEBP · Max 5 MB</span>
                  </div>

                  <div className="editor-avatar-row">
                    <div className="editor-avatar-frame">
                      {draftImageUrl ? (
                        <img
                          src={draftImageUrl}
                          alt="Draft profile preview"
                          className="editor-avatar-img"
                        />
                      ) : (
                        <span className="editor-avatar-fallback">{draftMonogram}</span>
                      )}
                    </div>

                    <div className="editor-avatar-controls">
                      <p className="editor-file-meta">
                        {draftImageUrl
                          ? `${draft.profileImageName || 'profile.jpg'}${
                              draft.profileImageSize ? ` · ${formatBytes(draft.profileImageSize)}` : ''
                            }`
                          : 'No picture set — showing monogram fallback.'}
                      </p>

                      <div className="editor-btn-group">
                        <input
                          ref={imageInputRef}
                          type="file"
                          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                          className="sr-only"
                          onChange={handleImagePick}
                        />
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => imageInputRef.current?.click()}
                        >
                          <Camera size={15} aria-hidden="true" />
                          <span>{draftImageUrl ? 'Change Picture' : 'Upload Picture'}</span>
                        </button>

                        {draftImageUrl && (
                          <>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() =>
                                openImagePreview(draftImageUrl, `${draft.name || 'Profile'} — Preview`)
                              }
                            >
                              <Eye size={15} aria-hidden="true" />
                              <span>Preview</span>
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger-ghost btn-sm"
                              onClick={handleRemoveImage}
                            >
                              <Trash2 size={15} aria-hidden="true" />
                              <span>Remove Picture</span>
                            </button>
                          </>
                        )}
                      </div>

                      {imageError && (
                        <p className="form-error inline-error" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          <span>{imageError}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </section>

                {/* Personal & Academic Info */}
                <section className="editor-card editor-card--full" aria-label="Personal information">
                  <div className="editor-section-head">
                    <h3 className="editor-section-title">Identity &amp; Academics</h3>
                    <span className="editor-hint">Synced across Hero, About &amp; Education</span>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="edit-name" className="form-label">
                        Full Name
                      </label>
                      <input
                        id="edit-name"
                        name="name"
                        type="text"
                        className={`form-input ${errors.name ? 'has-error' : ''}`}
                        value={draft.name}
                        onChange={handleFieldChange}
                        placeholder="Vishnu Vardhan P"
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="edit-email" className="form-label">
                        Email Address
                      </label>
                      <input
                        id="edit-email"
                        name="email"
                        type="email"
                        className={`form-input ${errors.email ? 'has-error' : ''}`}
                        value={draft.email}
                        onChange={handleFieldChange}
                        placeholder="vishnu24prabhu@gmail.com"
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-headline" className="form-label">
                      Professional Title / Headline
                    </label>
                    <input
                      id="edit-headline"
                      name="headline"
                      type="text"
                      className={`form-input ${errors.headline ? 'has-error' : ''}`}
                      value={draft.headline}
                      onChange={handleFieldChange}
                      placeholder="AI/ML Student | Aspiring AI Engineer | Building Intelligent Applications"
                    />
                    {errors.headline && <span className="form-error">{errors.headline}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="edit-bio" className="form-label">
                      Short Bio
                    </label>
                    <textarea
                      id="edit-bio"
                      name="bio"
                      className={`form-textarea editor-textarea ${errors.bio ? 'has-error' : ''}`}
                      value={draft.bio}
                      onChange={handleFieldChange}
                      placeholder="Write a concise professional bio..."
                    />
                    {errors.bio && <span className="form-error">{errors.bio}</span>}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="edit-college" className="form-label">
                        College / University
                      </label>
                      <input
                        id="edit-college"
                        name="college"
                        type="text"
                        className={`form-input ${errors.college ? 'has-error' : ''}`}
                        value={draft.college}
                        onChange={handleFieldChange}
                        placeholder="Vels University, Chennai"
                      />
                      {errors.college && <span className="form-error">{errors.college}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="edit-degree" className="form-label">
                        Degree
                      </label>
                      <input
                        id="edit-degree"
                        name="degree"
                        type="text"
                        className={`form-input ${errors.degree ? 'has-error' : ''}`}
                        value={draft.degree}
                        onChange={handleFieldChange}
                        placeholder="B.Tech CSE – Artificial Intelligence and Machine Learning"
                      />
                      {errors.degree && <span className="form-error">{errors.degree}</span>}
                    </div>
                  </div>
                </section>

                {/* Social Links */}
                <section className="editor-card editor-card--full" aria-label="Social profile links">
                  <div className="editor-section-head">
                    <h3 className="editor-section-title">Social Links</h3>
                    <span className="editor-hint">Validated before saving</span>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="edit-github" className="form-label">
                        GitHub URL
                      </label>
                      <div className="input-with-icon">
                        <Github size={16} aria-hidden="true" />
                        <input
                          id="edit-github"
                          name="github"
                          type="url"
                          className={`form-input ${errors.github ? 'has-error' : ''}`}
                          value={draft.github}
                          onChange={handleFieldChange}
                          placeholder="https://github.com/codebyvishnu24"
                        />
                      </div>
                      {errors.github && <span className="form-error">{errors.github}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="edit-linkedin" className="form-label">
                        LinkedIn URL
                      </label>
                      <div className="input-with-icon">
                        <Linkedin size={16} aria-hidden="true" />
                        <input
                          id="edit-linkedin"
                          name="linkedin"
                          type="url"
                          className={`form-input ${errors.linkedin ? 'has-error' : ''}`}
                          value={draft.linkedin}
                          onChange={handleFieldChange}
                          placeholder="https://linkedin.com/in/vishnu-vardhan-028769395"
                        />
                      </div>
                      {errors.linkedin && <span className="form-error">{errors.linkedin}</span>}
                    </div>
                  </div>
                </section>

                {/* Resume Upload */}
                <section className="editor-card editor-card--full" aria-label="Resume upload manager">
                  <div className="editor-section-head">
                    <h3 className="editor-section-title">Resume Upload</h3>
                    <span className="editor-hint">PDF format only · Max 10 MB</span>
                  </div>

                  <div className="editor-resume-row">
                    <div className="editor-resume-info">
                      <div className="icon-box" aria-hidden="true">
                        <FileText size={19} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <p className="editor-resume-name">
                          {draftResumeUrl ? draft.resumeFileName : 'No resume uploaded'}
                        </p>
                        <p className="editor-hint">
                          {draftResumeUrl
                            ? `${draft.resumeUpdatedAt || 'Ready to download'}${
                                draft.resumeFileSize ? ` · ${formatBytes(draft.resumeFileSize)}` : ''
                              }`
                            : 'Upload a PDF to enable Download CV and Resume Preview.'}
                        </p>
                      </div>
                    </div>

                    <div className="editor-btn-group">
                      <input
                        ref={resumeInputRef}
                        type="file"
                        accept=".pdf,application/pdf"
                        className="sr-only"
                        onChange={handleResumePick}
                      />
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => resumeInputRef.current?.click()}
                      >
                        <Upload size={15} aria-hidden="true" />
                        <span>{draftResumeUrl ? 'Replace Resume' : 'Upload Resume'}</span>
                      </button>

                      {draftResumeUrl && (
                        <>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() =>
                              openResumePreview(draftResumeUrl, draft.resumeFileName || 'Resume.pdf')
                            }
                          >
                            <Eye size={15} aria-hidden="true" />
                            <span>Preview</span>
                          </button>
                          <a
                            href={draftResumeUrl}
                            download={draft.resumeFileName || 'Resume.pdf'}
                            className="btn btn-ghost btn-sm"
                          >
                            <Download size={15} aria-hidden="true" />
                            <span>Download</span>
                          </a>
                          <button
                            type="button"
                            className="btn btn-danger-ghost btn-sm"
                            onClick={handleRemoveResume}
                          >
                            <Trash2 size={15} aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {resumeError && (
                    <p className="form-error inline-error" style={{ marginTop: '0.65rem' }} role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{resumeError}</span>
                    </p>
                  )}
                </section>
              </div>
            ) : (
              /* Live Preview Profile Card */
              <div className="profile-preview-shell">
                <div className="profile-preview-hero">
                  <div className="profile-preview-avatar">
                    {draftImageUrl ? (
                      <img src={draftImageUrl} alt={draft.name} className="editor-avatar-img" />
                    ) : (
                      <span className="editor-avatar-fallback">{draftMonogram}</span>
                    )}
                  </div>

                  <div className="profile-preview-identity">
                    <span className="badge badge--green" style={{ marginBottom: '0.65rem' }}>
                      Live Preview
                    </span>
                    <h3 className="profile-preview-name">{draft.name || 'Your Name'}</h3>
                    <p className="profile-preview-headline">{draft.headline || 'Professional Title'}</p>
                    <p className="profile-preview-bio">{draft.bio || 'Short bio preview.'}</p>
                  </div>
                </div>

                <div className="profile-preview-meta-grid">
                  <div className="profile-preview-tile">
                    <GraduationCap size={17} aria-hidden="true" />
                    <div>
                      <p className="editor-hint">Education</p>
                      <p className="profile-preview-tile-val">{draft.degree || 'Degree'}</p>
                      <p className="editor-hint">{draft.college || 'University'}</p>
                    </div>
                  </div>

                  <div className="profile-preview-tile">
                    <Mail size={17} aria-hidden="true" />
                    <div>
                      <p className="editor-hint">Email</p>
                      <p className="profile-preview-tile-val">{draft.email || 'email@example.com'}</p>
                    </div>
                  </div>
                </div>

                <div className="profile-preview-actions">
                  {previewGithub && (
                    <a
                      href={previewGithub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>View GitHub Profile</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                  {previewLinkedin && (
                    <a
                      href={previewLinkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Linkedin size={15} aria-hidden="true" />
                      <span>Connect on LinkedIn</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                  {draftResumeUrl && (
                    <a
                      href={draftResumeUrl}
                      download={draft.resumeFileName || 'Resume.pdf'}
                      className="btn btn-primary btn-sm"
                    >
                      <Download size={15} aria-hidden="true" />
                      <span>Download CV</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Footer */}
          <div className="modal-footer modal-footer--spread">
            <div className="storage-indicator">
              <Database size={14} aria-hidden="true" />
              <span>Persistent local storage (IndexedDB)</span>
            </div>

            <div className="modal-footer-buttons">
              <button
                type="button"
                className={`btn btn-sm ${isResetConfirm ? 'btn-danger' : 'btn-ghost'}`}
                onClick={handleReset}
                disabled={isSaving}
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>{isResetConfirm ? 'Confirm Reset' : 'Reset'}</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={closeEditModal}
                disabled={isSaving}
              >
                <span>Cancel</span>
              </button>

              <button type="submit" className="btn btn-accent btn-sm" disabled={isSaving}>
                {isSaving ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    <span>Saving…</span>
                  </>
                ) : (
                  <>
                    {Object.keys(errors).length > 0 ? <Save size={15} /> : <Check size={15} />}
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
