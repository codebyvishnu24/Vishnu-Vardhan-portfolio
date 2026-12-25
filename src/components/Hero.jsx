import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Pencil,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useProfile } from '../context/ProfileContext';
import { Reveal } from './Reveal';

export function Hero() {
  const showEditControls = Boolean(portfolioData.settings?.showEditControls);
  const {
    profile,
    monogram,
    profileImageUrl,
    resumeUrl,
    openEditModal,
    openImagePreview,
    copyEmail,
  } = useProfile();

  const [imgFailed, setImgFailed] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [profileImageUrl]);

  const showPhoto = Boolean(profileImageUrl) && !imgFailed;

  const handleCopyEmail = async () => {
    const ok = await copyEmail();
    if (ok) {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    }
  };

  return (
    <section id="home" className="section hero" aria-label="Introduction">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.availabilityText}</span>
            </div>

            <h1 className="hero-name">{profile.name}</h1>

            <p className="hero-headline">{profile.headline}</p>

            <p className="hero-intro">{profile.bio}</p>

            <div className="hero-ctas">
              <a href="#projects" className="btn btn-primary">
                <span>View Projects</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>

              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  download={profile.resumeFileName || 'Resume.pdf'}
                  className="btn btn-secondary"
                >
                  <Download size={17} aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              ) : (
                <a href="#resume" className="btn btn-secondary">
                  <Download size={17} aria-hidden="true" />
                  <span>Upload CV</span>
                </a>
              )}

              <a href={`mailto:${profile.email}`} className="btn btn-ghost">
                <Mail size={17} aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              {showEditControls && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={openEditModal}
                >
                  <Pencil size={15} aria-hidden="true" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>

            <div className="hero-socials" aria-label="Social links">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <Github size={16} aria-hidden="true" />
                <span>View GitHub Profile</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>Connect on LinkedIn</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="hero-social-link hero-social-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {emailCopied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span>{emailCopied ? 'Copied!' : profile.email}</span>
              </button>
            </div>
          </div>

          <div className="hero-portrait-wrap">
            <div className="portrait-card">
              <div className={`portrait-inner ${showPhoto ? 'has-photo' : ''}`}>
                {showPhoto ? (
                  <>
                    <div className="portrait-photo-desktop">
                      <img
                        src={profileImageUrl}
                        alt={`Portrait of ${profile.name}`}
                        className="portrait-img"
                        onError={() => setImgFailed(true)}
                      />
                      <div className="portrait-vignette" aria-hidden="true" />
                      <button
                        type="button"
                        className="portrait-preview-trigger"
                        onClick={() => openImagePreview()}
                        aria-label="Preview profile picture"
                        title="Preview full picture"
                      >
                        <Eye size={15} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="portrait-photo-compact">
                      <button
                        type="button"
                        className="portrait-avatar-wrap portrait-avatar-btn"
                        onClick={() => openImagePreview()}
                        aria-label="Preview profile picture"
                      >
                        <img
                          src={profileImageUrl}
                          alt={`Portrait of ${profile.name}`}
                          className="portrait-avatar-img"
                          onError={() => setImgFailed(true)}
                        />
                      </button>
                      <div className="portrait-meta">
                        <p className="portrait-meta-name">{profile.name}</p>
                        <p className="portrait-meta-sub">{profile.college}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="portrait-fallback">
                    <div className="portrait-glow" aria-hidden="true" />
                    <div className="portrait-ring" aria-hidden="true">
                      <span className="portrait-monogram">{monogram}</span>
                    </div>
                    <div className="portrait-meta">
                      <p className="portrait-meta-name">{profile.name}</p>
                      <p className="portrait-meta-sub">{profile.college}</p>
                    </div>
                  </div>
                )}

                <div className="portrait-badge-bottom">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <MapPin size={13} aria-hidden="true" />
                    <strong>{profile.location}</strong>
                  </span>
                  <span>2025–2029</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-cue">
          <a href="#about" className="scroll-cue-btn" aria-label="Scroll to About section">
            <span>Scroll</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
