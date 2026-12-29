'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE, SOCIAL_LINKS } from '@/data/projects';
import { DiagonalArrow } from './Controls';
import { WIPE_SPRING } from './motion';

export function ContactEmailButton() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitEngaged, setSubmitEngaged] = useState(false);

  const trimmedName = name.trim();
  const trimmedMessage = message.trim();
  const subjectText = trimmedName
    ? `Kontak Portofolio — ${trimmedName}`
    : 'Kontak Portofolio';
  const bodyText = trimmedName
    ? `Yth. Raya,\n\n${trimmedMessage}\n\nHormat saya,\n${trimmedName}`
    : `Yth. Raya,\n\n${trimmedMessage}`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SITE.email
  )}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

  const mailtoUrl = `mailto:${SITE.email}?subject=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(bodyText)}`;

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!trimmedMessage) {
      setError('Tulis pesan terlebih dahulu.');
      return;
    }
    setError('');
    const isMobile =
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      window.matchMedia('(pointer: coarse)').matches;

    if (isMobile) {
      window.location.href = mailtoUrl;
    } else {
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  }

  return (
    <form className="contact-card" onSubmit={handleSend} noValidate>
      <div className="contact-card__header">
        <span className="contact-card__label font-mono">
          DIRECT EMAIL · {SITE.location}
        </span>
        <div className="contact-card__address-row">
          <a href={mailtoUrl} className="contact-card__address contact-card__address-link">
            {SITE.email}
          </a>
          <button
            type="button"
            className="contact-card__copy-btn font-mono"
            onClick={handleCopyEmail}
          >
            {copied ? 'DISALIN ✓' : 'SALIN EMAIL'}
          </button>
        </div>
      </div>

      <div className="contact-card__fields">
        <div className="contact-card__field">
          <label className="contact-card__field-label font-mono" htmlFor="contact-name">
            NAMA
          </label>
          <input
            id="contact-name"
            type="text"
            className="contact-card__input"
            placeholder="Nama lengkap"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </div>

        <div className="contact-card__field">
          <label className="contact-card__field-label font-mono" htmlFor="contact-message">
            PESAN
          </label>
          <textarea
            id="contact-message"
            className="contact-card__textarea"
            placeholder="Tulis pesan Anda..."
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (error) setError('');
            }}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? 'contact-message-error' : undefined}
          />
          {error && (
            <p id="contact-message-error" className="contact-card__error font-mono" role="alert">
              {error}
            </p>
          )}
        </div>
      </div>

      <div className="contact-card__actions">
        <button
          type="submit"
          className="contact-card__submit"
          onMouseEnter={() => setSubmitEngaged(true)}
          onMouseLeave={() => setSubmitEngaged(false)}
          onFocus={() => setSubmitEngaged(true)}
          onBlur={() => setSubmitEngaged(false)}
        >
          <span>KIRIM EMAIL</span>
          <DiagonalArrow active={submitEngaged} size={18} />
        </button>
      </div>
    </form>
  );
}

export function ContactSocialRail() {
  const [activeIndex, setActiveIndex] = useState<string | null>(null);
  const shouldReduce = useReducedMotion();

  return (
    <div
      className="contact-social-rail contact-social-rail--five"
      role="list"
      aria-label="Elsewhere"
    >
      {SOCIAL_LINKS.map((item) => {
        const engaged = activeIndex === item.label;
        return (
          <div key={item.label} role="listitem" className="contact-social-item">
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-btn"
              onMouseEnter={() => setActiveIndex(item.label)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(item.label)}
              onBlur={() => setActiveIndex(null)}
              aria-label={`${item.label} (buka di tab baru)`}
            >
              <span className="contact-social-btn__layer contact-social-btn__layer--ink">
                <span className="contact-social-btn__label">{item.label}</span>
                <span className="contact-social-btn__arrow">
                  <DiagonalArrow active={engaged} size={18} />
                </span>
              </span>

              <motion.span
                className="contact-social-btn__wipe"
                aria-hidden="true"
                initial={false}
                animate={{
                  clipPath: engaged
                    ? 'inset(0 0% 0 0)'
                    : 'inset(0 100% 0 0)',
                }}
                transition={shouldReduce ? { duration: 0 } : WIPE_SPRING}
              >
                <span className="contact-social-btn__layer contact-social-btn__layer--paper">
                  <span className="contact-social-btn__label">{item.label}</span>
                  <span className="contact-social-btn__arrow">
                    <DiagonalArrow active={engaged} size={18} />
                  </span>
                </span>
              </motion.span>
            </a>
          </div>
        );
      })}
    </div>
  );
}
