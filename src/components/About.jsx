import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  Code2,
  Cpu,
  Eye,
  GraduationCap,
  Layers,
  Pencil,
  Trash2,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useProfile } from '../context/ProfileContext';
import { formatBytes, validateImageFile } from '../utils/profileStorage';
import { Reveal } from './Reveal';

const ICON_MAP = {
  Cpu,
  Code2,
  Layers,
};

export function About() {
  const { about, settings } = portfolioData;
  const showEditControls = Boolean(settings?.showEditControls);
  const {
    profile,
    monogram,
    profileImageUrl,
    savePartialAsset,
    openImagePreview,
    openEditModal,
  } = useProfile();

  const fileInputRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    setImgFailed(false);
  }, [profileImageUrl]);

  const showPhoto = Boolean(profileImageUrl) && !imgFailed;

  const handleQuickImageChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const err = validateImageFile(file);
    if (err) {
      setUploadError(err);
      return;
    }

    setUploadError('');
    await savePartialAsset(
      {
        profileImageMode: 'custom',
        profileImageName: file.name,
        profileImageSize: file.size,
        profileImageBlob: file,
      },
      'Profile picture updated and saved persistently.'
    );
  };

  const handleRemoveImage = async () => {
    setUploadError('');
    await savePartialAsset(
      {
        profileImageMode: 'none',
        profileImageName: '',
        profileImageSize: 0,
        profileImageBlob: null,
      },
      'Profile picture removed.'
    );
  };

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal variant="clip" className="section-header">
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 id="about-heading" className="section-title">
            {about.title}
          </h2>
        </Reveal>

        {/* Profile Identity & Quick Picture Manager Card */}
        <Reveal variant="scale-in" delay={60} className="about-profile-card">
          <div className="about-profile-main">
            <div className="about-avatar-frame">
              {showPhoto ? (
                <img
                  src={profileImageUrl}
                  alt={`Profile of ${profile.name}`}
                  className="about-avatar-img"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <span className="about-avatar-fallback">{monogram}</span>
              )}
            </div>

            <div className="about-profile-info">
              <div className="about-profile-title-row">
                <h3 className="about-profile-name">{profile.name}</h3>
                {showEditControls && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={openEditModal}
                  >
                    <Pencil size={14} aria-hidden="true" />
                    <span>Edit Profile</span>
                  </button>
                )}
              </div>
              <p className="about-profile-headline">{profile.headline}</p>
              <p className="about-profile-edu">
                <GraduationCap size={15} aria-hidden="true" />
                <span>
                  {profile.degree} · {profile.college}
                </span>
              </p>

              <div className="about-photo-actions">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={handleQuickImageChange}
                />
                {showEditControls && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Camera size={14} aria-hidden="true" />
                    <span>{showPhoto ? 'Change Picture' : 'Upload Picture'}</span>
                  </button>
                )}

                {showPhoto && (
                  <>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => openImagePreview()}
                    >
                      <Eye size={14} aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                    {showEditControls && (
                      <button
                        type="button"
                        className="btn btn-danger-ghost btn-sm"
                        onClick={handleRemoveImage}
                      >
                        <Trash2 size={14} aria-hidden="true" />
                        <span>Remove Picture</span>
                      </button>
                    )}
                  </>
                )}

                {profile.profileImageSize > 0 && showPhoto && (
                  <span className="about-file-size">
                    {formatBytes(profile.profileImageSize)}
                  </span>
                )}
              </div>

              {uploadError && (
                <p className="form-error inline-error" style={{ marginTop: '0.6rem' }} role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{uploadError}</span>
                </p>
              )}
            </div>
          </div>
        </Reveal>

        <div className="about-layout">
          <Reveal variant="slide-left" delay={80} className="about-copy">
            <p>{profile.bio}</p>
            {about.paragraphs.slice(1).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal variant="slide-right" delay={140} className="pillars-list stagger-grid">
            {about.focusAreas.map((area) => {
              const Icon = ICON_MAP[area.icon] || Cpu;
              return (
                <div key={area.title} className="pillar-card">
                  <div className="icon-box" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="pillar-title">{area.title}</h3>
                    <p className="pillar-desc">{area.description}</p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
