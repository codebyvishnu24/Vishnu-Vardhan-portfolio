import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Download, Pencil } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useProfile } from '../context/ProfileContext';
import { useActiveSection } from '../hooks/useScrollReveal';

const SECTION_IDS = portfolioData.navLinks.map((link) => link.id);

export function Navbar() {
  const { profile, monogram, resumeUrl, openEditModal } = useProfile();
  const showEditControls = Boolean(portfolioData.settings?.showEditControls);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 980 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen]);

  const handleNavClick = (id, event) => {
    setMobileOpen(false);
    if (id === 'home' && event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenEdit = () => {
    setMobileOpen(false);
    openEditModal();
  };

  return (
    <>
      <header className={`navbar-wrapper ${isScrolled ? 'is-scrolled' : ''}`}>
        <nav className="container navbar" aria-label="Primary Navigation">
          <a
            href="#home"
            className="nav-brand"
            aria-label={`${profile.name} home`}
            onClick={(e) => handleNavClick('home', e)}
          >
            <span className="nav-brand-mark" aria-hidden="true">
              {monogram}
            </span>
            <span className="nav-brand-name">{profile.name}</span>
          </a>

          <ul className="nav-links" role="list">
            {portfolioData.navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`nav-link ${activeId === link.id ? 'is-active' : ''}`}
                  aria-current={activeId === link.id ? 'page' : undefined}
                  onClick={link.id === 'home' ? (e) => handleNavClick('home', e) : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            {showEditControls && (
              <button
                type="button"
                className="btn btn-secondary btn-sm nav-edit-btn"
                onClick={openEditModal}
              >
                <Pencil size={14} aria-hidden="true" />
                <span>Edit Profile</span>
              </button>
            )}

            {resumeUrl && (
              <a
                href={resumeUrl}
                download={profile.resumeFileName || 'Resume.pdf'}
                className={`btn btn-secondary btn-sm ${showEditControls ? 'nav-resume-btn' : 'nav-edit-btn'}`}
                title="Download CV"
                aria-label="Download CV"
              >
                <Download size={15} aria-hidden="true" />
                {!showEditControls && <span>Resume</span>}
              </a>
            )}

            <button
              type="button"
              className="nav-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        className={`mobile-menu-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <div
        id="mobile-navigation"
        className={`mobile-menu ${mobileOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        aria-hidden={!mobileOpen}
      >
        <ul className="mobile-menu-list" role="list">
          {portfolioData.navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`mobile-menu-link ${activeId === link.id ? 'is-active' : ''}`}
                onClick={(e) => handleNavClick(link.id, e)}
                tabIndex={mobileOpen ? 0 : -1}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-menu-cta">
          {showEditControls && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleOpenEdit}
              tabIndex={mobileOpen ? 0 : -1}
            >
              <Pencil size={15} aria-hidden="true" />
              <span>Edit Profile</span>
            </button>
          )}

          {resumeUrl ? (
            <a
              href={resumeUrl}
              download={profile.resumeFileName || 'Resume.pdf'}
              className="btn btn-primary btn-sm"
              onClick={() => handleNavClick('resume')}
              tabIndex={mobileOpen ? 0 : -1}
            >
              <Download size={15} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          ) : (
            <a
              href="#contact"
              className="btn btn-primary btn-sm"
              onClick={() => handleNavClick('contact')}
              tabIndex={mobileOpen ? 0 : -1}
            >
              <span>Contact</span>
            </a>
          )}
        </div>
      </div>
    </>
  );
}
