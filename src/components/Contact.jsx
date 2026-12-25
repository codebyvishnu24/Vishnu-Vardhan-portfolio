import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  Pencil,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useProfile } from '../context/ProfileContext';
import { copyTextToClipboard, isValidEmail } from '../utils/profileStorage';
import { Reveal } from './Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a brief subject line.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

function formatShortHost(url, fallback) {
  try {
    const parsed = new URL(url);
    return `${parsed.hostname.replace(/^www\./, '')}${parsed.pathname}`.replace(/\/$/, '');
  } catch {
    return fallback;
  }
}

export function Contact() {
  const { contact, settings } = portfolioData;
  const showEditControls = Boolean(settings?.showEditControls);
  const showPhone = Boolean(settings?.showPhone);
  const { profile, copyEmail, openEditModal } = useProfile();

  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const isSubmitting = status.type === 'loading';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle' && status.type !== 'loading') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = async () => {
    const text = `To: ${profile.email}\nSubject: ${values.subject.trim()}\nFrom: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`;
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleCopyEmailClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const ok = await copyEmail();
    if (ok) {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    if (!contact.formEndpoint) {
      setStatus({
        type: 'info',
        message:
          'Your message is validated and ready, but in-page delivery is not connected to a backend endpoint yet. Use your email app below to send it directly, or configure contact.formEndpoint in src/data/portfolioData.js.',
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending your message…' });

    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      setValues(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Thank you — your message was delivered successfully. I will get back to you soon.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Message delivery failed due to a network or server error. Please try again or email me directly using the link below.',
      });
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal variant="clip" className="section-header">
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2 id="contact-heading" className="section-title">
            {contact.title}
          </h2>
          <p className="section-subtitle">{contact.subtitle}</p>
        </Reveal>

        <div className="contact-grid">
          <Reveal variant="slide-left" delay={80} className="contact-links stagger-grid">
            <div className="contact-link-card contact-link-card--email">
              <a href={`mailto:${profile.email}`} className="contact-link-anchor">
                <div className="contact-link-left">
                  <div className="icon-box" aria-hidden="true">
                    <Mail size={20} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p className="contact-link-label">Email · Contact Me</p>
                    <p className="contact-link-value">{profile.email}</p>
                  </div>
                </div>
              </a>

              <button
                type="button"
                className="btn btn-ghost btn-sm contact-copy-btn"
                onClick={handleCopyEmailClick}
                aria-label="Copy email address"
              >
                {emailCopied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{emailCopied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {showPhone && profile.phone && (
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="contact-link-card"
              >
                <div className="contact-link-left">
                  <div className="icon-box" aria-hidden="true">
                    <Phone size={20} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p className="contact-link-label">Phone</p>
                    <p className="contact-link-value">{profile.phone}</p>
                  </div>
                </div>
                <ArrowUpRight size={18} className="contact-link-arrow" aria-hidden="true" />
              </a>
            )}

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <div className="contact-link-left">
                <div className="icon-box" aria-hidden="true">
                  <Github size={20} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="contact-link-label">View GitHub Profile</p>
                  <p className="contact-link-value">
                    {formatShortHost(profile.github, 'github.com')}
                  </p>
                </div>
              </div>
              <ArrowUpRight size={18} className="contact-link-arrow" aria-hidden="true" />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <div className="contact-link-left">
                <div className="icon-box" aria-hidden="true">
                  <Linkedin size={20} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="contact-link-label">Connect on LinkedIn</p>
                  <p className="contact-link-value">{profile.name}</p>
                </div>
              </div>
              <ArrowUpRight size={18} className="contact-link-arrow" aria-hidden="true" />
            </a>

            <div className="contact-quick-actions">
              <a href={`mailto:${profile.email}`} className="btn btn-primary btn-sm">
                <Mail size={15} aria-hidden="true" />
                <span>Contact Me</span>
              </a>
              {showEditControls && (
                <button type="button" className="btn btn-secondary btn-sm" onClick={openEditModal}>
                  <Pencil size={14} aria-hidden="true" />
                  <span>Edit Contact Info</span>
                </button>
              )}
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={140} className="contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className={`form-input ${errors.name ? 'has-error' : ''}`}
                    placeholder="Your name"
                    value={values.name}
                    onChange={handleChange}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <span id="error-name" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <span id="error-email" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className={`form-input ${errors.subject ? 'has-error' : ''}`}
                  placeholder="Internship, collaboration, or inquiry"
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <span id="error-subject" className="form-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                  placeholder="Write your message here..."
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span id="error-message" className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {status.type === 'success' && (
                <div className="form-status form-status--success" role="status">
                  <div className="form-status-head">
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{status.message}</span>
                  </div>
                </div>
              )}

              {status.type === 'error' && (
                <div className="form-status form-status--error" role="alert">
                  <div className="form-status-head">
                    <AlertCircle size={17} aria-hidden="true" />
                    <span>{status.message}</span>
                  </div>
                </div>
              )}

              {status.type === 'info' && (
                <div className="form-status form-status--info" role="status">
                  <div className="form-status-head">
                    <Info size={17} aria-hidden="true" />
                    <span>{status.message}</span>
                  </div>
                  <div className="form-status-actions">
                    <a href={buildMailtoHref()} className="btn btn-primary btn-sm">
                      <Mail size={15} aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleCopyMessage}
                    >
                      {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                      <span>{copied ? 'Copied' : 'Copy Message'}</span>
                    </button>
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-accent" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    <span>{contact.formEndpoint ? 'Send Message' : 'Prepare Message'}</span>
                  </>
                )}
              </button>

              <p className="form-footnote">{contact.formNote}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
