import { useRef, useState } from 'react';
import {
  BOOKING_URL,
  GUIDE_URL,
  N8N_WEBHOOK_URL,
  PARTNER_AGREEMENT_URL,
  PRIVACY_URL,
  SEGMENT,
  isRealWebUrl,
} from '../config/constants';
import type { CopyDictionary, Lang } from '../config/translations';
import { trackConversion, type ConsentStatus } from '../utils/consent';

interface PartnerFormProps {
  dict: CopyDictionary;
  lang: Lang;
  consentState: ConsentStatus;
  highlightGuideNote: boolean;
}

type ErrorKey = keyof CopyDictionary['form']['errors'];

export interface PartnerLeadPayload {
  naam: string;
  email: string;
  bedrijf: string;
  website: string;
  type_platform: string;
  aantal_klanten: string;
  akkoord: boolean;
  akkoord_overeenkomst: boolean;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  page_url: string;
  segment: typeof SEGMENT;
  language: Lang;
  website_veld: string;
  timestamp: string;
  source: 'landing-page';
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidWebsite(site: string): boolean {
  return /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(site);
}

export function PartnerForm({
  dict,
  lang,
  consentState,
  highlightGuideNote,
}: PartnerFormProps) {
  const [naam, setNaam] = useState('');
  const [email, setEmail] = useState('');
  const [bedrijf, setBedrijf] = useState('');
  const [website, setWebsite] = useState('');
  const [typePlatform, setTypePlatform] = useState('E-commerce platform');
  const [aantalKlanten, setAantalKlanten] = useState('');
  const [akkoord, setAkkoord] = useState(false);
  const [akkoordOvereenkomst, setAkkoordOvereenkomst] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [errorKeys, setErrorKeys] = useState<Partial<Record<string, ErrorKey>>>({});
  const [hasSubmitError, setHasSubmitError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const fieldRefs = useRef<Record<string, HTMLInputElement | HTMLSelectElement | null>>({});

  const clearFieldError = (fieldId: string) => {
    setErrorKeys((prev) => {
      if (!prev[fieldId]) return prev;
      const next = { ...prev };
      delete next[fieldId];
      return next;
    });
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<string, ErrorKey>> = {};
    let firstInvalid: string | null = null;

    const fail = (id: string, key: ErrorKey) => {
      nextErrors[id] = key;
      if (!firstInvalid) firstInvalid = id;
    };

    if (!naam.trim()) fail('naam', 'naamRequired');

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      fail('email', 'emailRequired');
    } else if (!isValidEmail(trimmedEmail)) {
      fail('email', 'emailInvalid');
    }

    if (!bedrijf.trim()) fail('bedrijf', 'bedrijfRequired');

    const trimmedSite = website.trim();
    if (!trimmedSite) {
      fail('website', 'websiteRequired');
    } else if (!isValidWebsite(trimmedSite)) {
      fail('website', 'websiteInvalid');
    }

    if (!typePlatform) fail('type_platform', 'platformRequired');
    if (!aantalKlanten) fail('aantal_klanten', 'merchantsRequired');
    if (!akkoord) fail('akkoord', 'consentRequired');
    if (!akkoordOvereenkomst) fail('akkoord_overeenkomst', 'agreementRequired');

    setErrorKeys(nextErrors);

    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return false;
    }
    return true;
  };

  const buildPayload = (): PartnerLeadPayload => {
    const params = new URLSearchParams(window.location.search);
    return {
      naam: naam.trim(),
      email: email.trim(),
      bedrijf: bedrijf.trim(),
      website: website.trim(),
      type_platform: typePlatform,
      aantal_klanten: aantalKlanten,
      akkoord: Boolean(akkoord),
      akkoord_overeenkomst: Boolean(akkoordOvereenkomst),
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_content: params.get('utm_content') || '',
      page_url: window.location.href,
      segment: SEGMENT,
      language: lang,
      website_veld: honeypot,
      timestamp: new Date().toISOString(),
      source: 'landing-page',
    };
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setHasSubmitError(false);

    if (honeypot.trim() !== '') {
      setIsSuccess(true);
      trackConversion(consentState, lang);
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);
    const payload = buildPayload();

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok || response.status !== 200) {
        setHasSubmitError(true);
        return;
      }
      setIsSuccess(true);
      trackConversion(consentState, lang);
    } catch {
      setHasSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasBookingUrl = isRealWebUrl(BOOKING_URL, 'BOOKING_URL');
  const hasGuideUrl = isRealWebUrl(GUIDE_URL, 'GUIDE_URL');
  const privacyHref = isRealWebUrl(PRIVACY_URL, 'PRIVACY_URL')
    ? PRIVACY_URL.trim()
    : 'https://payltr.eu/privacybeleid/';

  const errorText = (fieldId: string): string => {
    const key = errorKeys[fieldId];
    return key ? dict.form.errors[key] : '';
  };

  return (
    <div className="form-card reveal">
      {!isSuccess ? (
        <form id="partner-form" onSubmit={handleSubmit} noValidate>
          <div className="form-card-header">
            <h3 className="form-card-title">{dict.form.title}</h3>
            <p
              className={`form-card-subtitle${highlightGuideNote ? ' is-highlighted' : ''}`}
              id="form-guide-subtitle"
            >
              {dict.form.guideSubtitle}
            </p>
          </div>

          {/* Honeypot field */}
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="website_veld">Leave this field empty</label>
            <input
              type="text"
              id="website_veld"
              name="website_veld"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <input type="hidden" id="segment" name="segment" value={SEGMENT} />

          <div className="form-grid-2">
            <div className={`field-group${errorKeys.naam ? ' has-error' : ''}`}>
              <label htmlFor="naam">
                <span>{dict.form.labelNaam}</span>{' '}
                <span className="required-mark" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.naam = el;
                }}
                type="text"
                id="naam"
                name="naam"
                autoComplete="name"
                required
                aria-invalid={Boolean(errorKeys.naam) || undefined}
                aria-describedby="naam-error"
                value={naam}
                onChange={(e) => {
                  setNaam(e.target.value);
                  clearFieldError('naam');
                }}
              />
              <p className="field-error" id="naam-error" role="alert">
                {errorText('naam')}
              </p>
            </div>

            <div className={`field-group${errorKeys.email ? ' has-error' : ''}`}>
              <label htmlFor="email">
                <span>{dict.form.labelEmail}</span>{' '}
                <span className="required-mark" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.email = el;
                }}
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                required
                aria-invalid={Boolean(errorKeys.email) || undefined}
                aria-describedby="email-error"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError('email');
                }}
              />
              <p className="field-error" id="email-error" role="alert">
                {errorText('email')}
              </p>
            </div>
          </div>

          <div className="form-grid-2">
            <div className={`field-group${errorKeys.bedrijf ? ' has-error' : ''}`}>
              <label htmlFor="bedrijf">
                <span>{dict.form.labelBedrijf}</span>{' '}
                <span className="required-mark" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.bedrijf = el;
                }}
                type="text"
                id="bedrijf"
                name="bedrijf"
                autoComplete="organization"
                required
                aria-invalid={Boolean(errorKeys.bedrijf) || undefined}
                aria-describedby="bedrijf-error"
                value={bedrijf}
                onChange={(e) => {
                  setBedrijf(e.target.value);
                  clearFieldError('bedrijf');
                }}
              />
              <p className="field-error" id="bedrijf-error" role="alert">
                {errorText('bedrijf')}
              </p>
            </div>

            <div className={`field-group${errorKeys.website ? ' has-error' : ''}`}>
              <label htmlFor="website">
                <span>{dict.form.labelWebsite}</span>{' '}
                <span className="required-mark" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.website = el;
                }}
                type="text"
                id="website"
                name="website"
                autoComplete="url"
                inputMode="url"
                placeholder="https://"
                required
                aria-invalid={Boolean(errorKeys.website) || undefined}
                aria-describedby="website-error"
                value={website}
                onChange={(e) => {
                  setWebsite(e.target.value);
                  clearFieldError('website');
                }}
              />
              <p className="field-error" id="website-error" role="alert">
                {errorText('website')}
              </p>
            </div>
          </div>

          <div className="form-grid-2">
            <div className={`field-group${errorKeys.type_platform ? ' has-error' : ''}`}>
              <label htmlFor="type_platform">
                <span>{dict.form.labelPlatformType}</span>{' '}
                <span className="required-mark" aria-hidden="true">
                  *
                </span>
              </label>
              <select
                ref={(el) => {
                  fieldRefs.current.type_platform = el;
                }}
                id="type_platform"
                name="type_platform"
                required
                aria-invalid={Boolean(errorKeys.type_platform) || undefined}
                aria-describedby="type_platform-error"
                value={typePlatform}
                onChange={(e) => {
                  setTypePlatform(e.target.value);
                  clearFieldError('type_platform');
                }}
              >
                <option value="">{dict.form.selectPlaceholder}</option>
                <option value="Payment provider (PSP)">{dict.form.platformPsp}</option>
                <option value="E-commerce platform">{dict.form.platformEcom}</option>
                <option value="Accounting, ERP or WMS">{dict.form.platformErp}</option>
                <option value="Fintech or bank">{dict.form.platformFintech}</option>
                <option value="Other">{dict.form.platformOther}</option>
              </select>
              <p className="field-error" id="type_platform-error" role="alert">
                {errorText('type_platform')}
              </p>
            </div>

            <div className={`field-group${errorKeys.aantal_klanten ? ' has-error' : ''}`}>
              <label htmlFor="aantal_klanten">
                <span>{dict.form.labelMerchants}</span>{' '}
                <span className="required-mark" aria-hidden="true">
                  *
                </span>
              </label>
              <select
                ref={(el) => {
                  fieldRefs.current.aantal_klanten = el;
                }}
                id="aantal_klanten"
                name="aantal_klanten"
                required
                aria-invalid={Boolean(errorKeys.aantal_klanten) || undefined}
                aria-describedby="aantal_klanten-error"
                value={aantalKlanten}
                onChange={(e) => {
                  setAantalKlanten(e.target.value);
                  clearFieldError('aantal_klanten');
                }}
              >
                <option value="">{dict.form.selectPlaceholder}</option>
                <option value="Under 100">{dict.form.merchantsUnder100}</option>
                <option value="100 to 1,000">{dict.form.merchants100to1k}</option>
                <option value="1,000 to 10,000">{dict.form.merchants1kto10k}</option>
                <option value="More than 10,000">{dict.form.merchantsOver10k}</option>
              </select>
              <p className="field-error" id="aantal_klanten-error" role="alert">
                {errorText('aantal_klanten')}
              </p>
            </div>
          </div>

          <div className={`field-group checkbox-group${errorKeys.akkoord ? ' has-error' : ''}`}>
            <label className="checkbox-label" htmlFor="akkoord">
              <input
                ref={(el) => {
                  fieldRefs.current.akkoord = el;
                }}
                type="checkbox"
                id="akkoord"
                name="akkoord"
                required
                aria-invalid={Boolean(errorKeys.akkoord) || undefined}
                aria-describedby="akkoord-error"
                checked={akkoord}
                onChange={(e) => {
                  setAkkoord(e.target.checked);
                  clearFieldError('akkoord');
                }}
              />
              <span>
                <span>{dict.form.consentPrefix}</span>
                <a href={privacyHref} id="privacy-link" target="_blank" rel="noopener">
                  {dict.form.consentLink}
                </a>
                <span>{dict.form.consentSuffix}</span>{' '}
                <span className="required-mark" aria-hidden="true">
                  *
                </span>
              </span>
            </label>
            <p className="field-error" id="akkoord-error" role="alert">
              {errorText('akkoord')}
            </p>
          </div>

          <div
            className={`field-group checkbox-group${
              errorKeys.akkoord_overeenkomst ? ' has-error' : ''
            }`}
          >
            <label className="checkbox-label" htmlFor="akkoord_overeenkomst">
              <input
                ref={(el) => {
                  fieldRefs.current.akkoord_overeenkomst = el;
                }}
                type="checkbox"
                id="akkoord_overeenkomst"
                name="akkoord_overeenkomst"
                required
                aria-invalid={Boolean(errorKeys.akkoord_overeenkomst) || undefined}
                aria-describedby="akkoord_overeenkomst-error"
                checked={akkoordOvereenkomst}
                onChange={(e) => {
                  setAkkoordOvereenkomst(e.target.checked);
                  clearFieldError('akkoord_overeenkomst');
                }}
              />
              <span>
                <span>{dict.form.agreementPrefix}</span>
                <a
                  href={PARTNER_AGREEMENT_URL}
                  id="agreement-link"
                  target="_blank"
                  rel="noopener"
                >
                  {dict.form.agreementLink}
                </a>
                <span>{dict.form.agreementSuffix}</span>{' '}
                <span className="required-mark" aria-hidden="true">
                  *
                </span>
              </span>
            </label>
            <p className="field-error" id="akkoord_overeenkomst-error" role="alert">
              {errorText('akkoord_overeenkomst')}
            </p>
          </div>

          {hasSubmitError && (
            <div className="form-alert form-alert-error" id="form-error-banner" role="alert">
              {dict.form.submitError}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary btn-lg btn-submit"
            id="submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? dict.form.submitting : dict.form.submit}
          </button>

          {dict.form.footnote && (
            <p className="form-footnote" id="form-footnote">
              {dict.form.footnote}
            </p>
          )}
        </form>
      ) : (
        <div className="form-success" id="form-success" role="status" aria-live="polite">
          <div className="success-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h3>{dict.success.heading}</h3>
          <p>{dict.success.body}</p>
          {(hasBookingUrl || hasGuideUrl) && (
            <div className="success-links" id="success-links">
              {hasBookingUrl && (
                <a
                  href={BOOKING_URL.trim()}
                  id="booking-link"
                  className="btn btn-primary btn-lg"
                  target="_blank"
                  rel="noopener"
                >
                  {dict.success.bookingCta}
                </a>
              )}
              {hasGuideUrl && (
                <a
                  href={GUIDE_URL.trim()}
                  id="success-guide-link"
                  className="btn btn-secondary btn-lg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.success.guideCta}
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
