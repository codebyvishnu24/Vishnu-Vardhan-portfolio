import React from 'react';
import { useProfile } from '../context/ProfileContext';

export function Footer() {
  const { profile } = useProfile();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {year} {profile.name}. Built with React &amp; Vite.
        </p>

        <div className="footer-links" aria-label="Footer links">
          <a href="#home" className="footer-link">
            Back to top
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="footer-link">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
