import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import {
  getStoredRsvps,
  submitRsvp,
  type RsvpSubmissionRecord,
} from '../utils/rsvpService';
import {
  validateRsvpForm,
  type AttendanceChoice,
  type RsvpValidationErrors,
} from '../utils/validation';
import { GoldPearlDivider, PalaceMandalaCorner } from './RoyalOrnaments';
import { IvoryRoseArrangement } from './FloralAssets';
import { useScrollReveal } from '../utils/useScrollReveal';

interface RSVPSectionProps {
  heading: string;
  subtitle: string;
  hostPhoneDisplay: string;
  hostWhatsappDigits: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  attendanceLabel: string;
  yesOption: string;
  noOption: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  submittingLabel: string;
  successTitle: string;
  whatsappCtaLabel: string;
  demoNote: string;
}

export const RSVPSection: React.FC<RSVPSectionProps> = ({
  heading,
  subtitle,
  hostPhoneDisplay,
  hostWhatsappDigits,
  nameLabel,
  namePlaceholder,
  phoneLabel,
  phonePlaceholder,
  attendanceLabel,
  yesOption,
  noOption,
  messageLabel,
  messagePlaceholder,
  submitLabel,
  submittingLabel,
  successTitle,
  whatsappCtaLabel,
  demoNote,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [attendance, setAttendance] = useState<AttendanceChoice>('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<RsvpValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] =
    useState<RsvpSubmissionRecord | null>(null);
  const [recentRsvps, setRecentRsvps] = useState<RsvpSubmissionRecord[]>([]);

  useEffect(() => {
    setRecentRsvps(getStoredRsvps());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validateRsvpForm({
      name,
      phone,
      attendance,
      message,
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const selectedChoice = attendance as Exclude<AttendanceChoice, ''>;
      const attendanceLabelText =
        selectedChoice === 'yes' ? yesOption : noOption;

      const saved = await submitRsvp({
        hostWhatsappDigits,
        name,
        phone,
        attendance: selectedChoice,
        attendanceLabel: attendanceLabelText,
        message,
      });

      setSubmittedRecord(saved);
      setRecentRsvps(getStoredRsvps());
      setName('');
      setPhone('');
      setAttendance('');
      setMessage('');

      // Launch WhatsApp directly to +91 8788156563 with the formatted message
      window.open(saved.whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch {
      setSubmitError('Could not prepare your message right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      ref={ref}
      className={`section-wrap reveal-on-scroll ${
        isVisible ? 'reveal-on-scroll--visible' : ''
      }`}
    >
      <div className="rsvp-ledger">
        <PalaceMandalaCorner position="bottom-left" size={70} />
        <PalaceMandalaCorner position="bottom-right" size={70} />

        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-slow"
          style={{
            position: 'absolute',
            top: '-10px',
            left: '-10px',
            width: '92px',
            pointerEvents: 'none',
          }}
        />
        <IvoryRoseArrangement
          variant="corner-bloom"
          className="animate-sway-gentle"
          style={{
            position: 'absolute',
            top: '-10px',
            right: '-10px',
            width: '92px',
            transform: 'scaleX(-1)',
            pointerEvents: 'none',
          }}
        />

        <p className="section-eyebrow">Kindly Respond</p>
        <h2 className="section-heading">{heading}</h2>
        <p
          style={{
            textAlign: 'center',
            color: 'var(--ink-muted)',
            margin: '0 auto 0.75rem',
            fontSize: '0.95rem',
          }}
        >
          {subtitle}
        </p>

        <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
          <a
            href={`tel:${hostPhoneDisplay.replace(/\s+/g, '')}`}
            className="host-phone-chip"
          >
            <Phone size={14} color="#c5a467" />
            <span>Host Contact: {hostPhoneDisplay}</span>
          </a>
        </div>

        <GoldPearlDivider compact />

        {submittedRecord ? (
          <div className="rsvp-success-box" role="status">
            <CheckCircle2
              size={34}
              color="#2c6e49"
              style={{ margin: '0 auto 0.65rem' }}
            />
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                color: 'var(--velvet-navy)',
                margin: '0 0 0.35rem',
              }}
            >
              {successTitle}
            </h3>
            <p style={{ margin: '0 0 0.35rem', color: 'var(--ink-secondary)' }}>
              <strong>{submittedRecord.name}</strong> ({submittedRecord.phone})
              &mdash; {submittedRecord.attendanceLabel}
            </p>
            <p
              style={{
                margin: '0 0 1.15rem',
                fontSize: '0.84rem',
                color: 'var(--ink-muted)',
              }}
            >
              Tap below if WhatsApp didn&apos;t open automatically to deliver your
              message to {hostPhoneDisplay}.
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem',
                justifyContent: 'center',
              }}
            >
              <a
                href={submittedRecord.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-primary"
              >
                <MessageCircle size={15} />
                <span>{whatsappCtaLabel}</span>
              </a>
              <button
                type="button"
                className="btn-royal-secondary"
                onClick={() => setSubmittedRecord(null)}
              >
                Send Another Response
              </button>
            </div>
          </div>
        ) : (
          <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="rsvp-name" className="form-label">
                {nameLabel}
              </label>
              <input
                id="rsvp-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name)
                    setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder={namePlaceholder}
                className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="rsvp-phone" className="form-label">
                {phoneLabel}
              </label>
              <input
                id="rsvp-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone)
                    setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder={phonePlaceholder}
                className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && <p className="form-error">{errors.phone}</p>}
            </div>

            <div className="form-field">
              <span className="form-label" id="rsvp-attendance-label">
                {attendanceLabel}
              </span>
              <div
                className="attendance-options"
                role="radiogroup"
                aria-labelledby="rsvp-attendance-label"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={attendance === 'yes'}
                  className={`attendance-pill ${
                    attendance === 'yes' ? 'attendance-pill--selected' : ''
                  }`}
                  onClick={() => {
                    setAttendance('yes');
                    if (errors.attendance)
                      setErrors((prev) => ({ ...prev, attendance: undefined }));
                  }}
                >
                  {yesOption}
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={attendance === 'no'}
                  className={`attendance-pill ${
                    attendance === 'no' ? 'attendance-pill--selected' : ''
                  }`}
                  onClick={() => {
                    setAttendance('no');
                    if (errors.attendance)
                      setErrors((prev) => ({ ...prev, attendance: undefined }));
                  }}
                >
                  {noOption}
                </button>
              </div>
              {errors.attendance && (
                <p className="form-error">{errors.attendance}</p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="rsvp-message" className="form-label">
                {messageLabel}
              </label>
              <textarea
                id="rsvp-message"
                name="message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={messagePlaceholder}
                className="form-textarea"
              />
            </div>

            {submitError && <p className="form-error">{submitError}</p>}

            <button
              type="submit"
              className="btn-royal-primary"
              disabled={isSubmitting}
              style={{ width: '100%' }}
            >
              <Send size={15} />
              <span>{isSubmitting ? submittingLabel : submitLabel}</span>
            </button>

            <p
              style={{
                margin: 0,
                textAlign: 'center',
                fontSize: '0.76rem',
                color: 'var(--ink-muted)',
              }}
            >
              {demoNote}
            </p>
          </form>
        )}

        {recentRsvps.length > 0 && (
          <div
            style={{
              maxWidth: '520px',
              margin: '2rem auto 0',
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(197, 164, 103, 0.25)',
            }}
          >
            <p
              style={{
                fontSize: '0.74rem',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--champagne-gold-dark)',
                margin: '0 0 0.75rem',
                textAlign: 'center',
              }}
            >
              Recent Saved Responses ({recentRsvps.length})
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {recentRsvps.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.82)',
                    border: '1px solid rgba(134, 167, 203, 0.3)',
                    fontSize: '0.86rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      fontWeight: 600,
                      color: 'var(--velvet-navy)',
                    }}
                  >
                    <span>
                      {item.name} &middot;{' '}
                      <span style={{ fontWeight: 400, color: 'var(--ink-muted)' }}>
                        {item.phone}
                      </span>
                    </span>
                    <span style={{ color: 'var(--champagne-gold-dark)' }}>
                      {item.attendance === 'yes' ? 'Attending' : 'Unable to attend'}
                    </span>
                  </div>
                  {item.message && (
                    <p
                      style={{
                        margin: '0.3rem 0 0',
                        color: 'var(--ink-secondary)',
                        fontStyle: 'italic',
                      }}
                    >
                      &ldquo;{item.message}&rdquo;
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
