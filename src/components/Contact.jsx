import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Loader2, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.email}`;

export default function Contact({ copy }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [statusNote, setStatusNote] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const next = {};
    const trimmedEmail = form.email.trim();
    if (!form.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) {
      next.message = 'Please write a short message.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    setErrors({});
    setStatus('sending');
    setStatusNote('');

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim() || 'New Portfolio Contact Message';
    const trimmedMessage = form.message.trim();

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          _subject: `Portfolio Message: ${trimmedSubject}`,
          _replyto: trimmedEmail,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess =
        response.ok && (data.success === true || data.success === 'true');

      if (!isSuccess) {
        throw new Error(data.message || 'Could not send message right now.');
      }

      setStatus('sent');
      setStatusNote(`Message delivered to ${PROFILE.email}. Thank you for reaching out!`);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setStatusNote(
        err?.message ||
          'Direct delivery could not complete. You can send immediately via your email client below.'
      );
    }
  };

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  )}`;

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-split-grid">
          {/* Left Column */}
          <Reveal variant="fade-up" className="contact-info-col">
            <h2 className="mt-0 mb-3 contact-headline">
              {copy.contactHeadlinePre}
              <span className="text-primary">{copy.contactHeadlineAccent}</span>
            </h2>
            <p className="contact-subcopy mb-5">{copy.contactIntro}</p>

            <div className="contact-email-block">
              <span className="contact-micro-label">EMAIL</span>
              <div className="contact-email-row">
                <a href={`mailto:${PROFILE.email}`} className="contact-email-value">
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  className={`contact-copy-btn ${copied ? 'is-copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={13} strokeWidth={2.2} /> : <Copy size={13} strokeWidth={1.8} />}
                  <span>{copied ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
            </div>

            <div className="contact-meta-box">
              <div className="contact-meta-cell">
                <span className="contact-micro-label contact-icon-label">
                  <Phone size={13} strokeWidth={1.8} className="text-primary" />
                  <span>PHONE</span>
                </span>
                <a href={`tel:${PROFILE.phone}`} className="contact-meta-value">
                  {PROFILE.phone}
                </a>
              </div>

              <div className="contact-meta-cell">
                <span className="contact-micro-label contact-icon-label">
                  <MapPin size={13} strokeWidth={1.8} className="text-primary" />
                  <span>BASED IN</span>
                </span>
                <span className="contact-meta-value">{PROFILE.location}</span>
              </div>
            </div>

            <div className="contact-social-links">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-item"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} strokeWidth={1.8} />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-item"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} strokeWidth={1.8} />
              </a>
              <a href={`mailto:${PROFILE.email}`} className="contact-social-item">
                <span>Email</span>
                <ArrowUpRight size={14} strokeWidth={1.8} />
              </a>
            </div>
          </Reveal>

          {/* Right Column: Clean Bordered Underline Form */}
          <Reveal variant="fade-up" delay={100} className="contact-form-col">
            <div className="contact-form-card">
              <div className="contact-form-header">
                <span className="contact-micro-label">SEND A MESSAGE</span>
                <span className="contact-form-dot" aria-hidden="true" />
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="contact-form-row-2">
                  <div className="contact-field">
                    <label htmlFor="contact-name" className="contact-micro-label">
                      YOUR NAME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      className="contact-line-input"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                    />
                    {errors.name && <div className="form-error">{errors.name}</div>}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email" className="contact-micro-label">
                      EMAIL *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      className="contact-line-input"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                    />
                    {errors.email && <div className="form-error">{errors.email}</div>}
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject" className="contact-micro-label">
                    SUBJECT
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    className="contact-line-input"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message" className="contact-micro-label">
                    MESSAGE *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    name="message"
                    required
                    className="contact-line-input contact-line-textarea"
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                  />
                  {errors.message && <div className="form-error">{errors.message}</div>}
                </div>

                {status === 'sent' && (
                  <div className="contact-status-box is-success mb-3" role="status">
                    {statusNote}
                  </div>
                )}

                {status === 'error' && (
                  <div className="contact-status-box is-error mb-3" role="alert">
                    <span>{statusNote} </span>
                    <a href={mailtoFallback} className="contact-or-link font-weight-bold">
                      Open Email App →
                    </a>
                  </div>
                )}

                <div className="contact-form-actions">
                  <button
                    type="submit"
                    className="contact-submit-btn"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={15} strokeWidth={2.2} className="contact-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>{copy.sendBtn}</span>
                        <ArrowRight size={15} strokeWidth={2} />
                      </>
                    )}
                  </button>
                  <span className="contact-or-email">
                    Or email{' '}
                    <a href={`mailto:${PROFILE.email}`} className="contact-or-link">
                      {PROFILE.email}
                    </a>
                  </span>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
