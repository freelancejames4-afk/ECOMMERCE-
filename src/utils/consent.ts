import {
  CONSENT_STORAGE_KEY,
  GA4_ID,
  LANG_STORAGE_KEY,
  LINKEDIN_PARTNER_ID,
  isConfiguredValue,
} from '../config/constants';
import type { Lang } from '../config/translations';

export type ConsentStatus = 'accepted' | 'declined' | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    _linkedin_data_partner_ids?: string[];
    lintrk?: (action: string, data: Record<string, unknown>) => void;
  }
}

let gaScriptLoaded = false;
let liScriptLoaded = false;

export function readStoredLang(): Lang | null {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'nl' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return null;
}

export function writeStoredLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function detectInitialLang(): Lang {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get('lang') || '').trim().toLowerCase();
    if (paramLang === 'nl' || paramLang === 'en') {
      writeStoredLang(paramLang);
      return paramLang;
    }
  } catch {
    // Ignore URL parsing errors
  }

  const saved = readStoredLang();
  if (saved) return saved;

  const browserLang = (navigator.language || '').toLowerCase();
  return browserLang.indexOf('nl') === 0 ? 'nl' : 'en';
}

export function ensureConsentModeDefault(): void {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtagProxy(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
}

export function readStoredConsent(): ConsentStatus {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { status?: string; expiresAt?: number };
    if (!parsed || (parsed.status !== 'accepted' && parsed.status !== 'declined')) {
      return null;
    }
    if (typeof parsed.expiresAt !== 'number' || parsed.expiresAt <= Date.now()) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }
    return parsed.status;
  } catch {
    return null;
  }
}

export function writeStoredConsent(status: 'accepted' | 'declined'): void {
  try {
    const expires = new Date();
    expires.setMonth(expires.getMonth() + 6);
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({
        status,
        expiresAt: expires.getTime(),
      })
    );
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function loadConsentedAnalytics(): void {
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
    });
  }

  if (!gaScriptLoaded && isConfiguredValue(GA4_ID, 'GA4_ID')) {
    gaScriptLoaded = true;
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID.trim())}`;
    document.head.appendChild(gaScript);

    window.gtag?.('js', new Date());
    window.gtag?.('config', GA4_ID.trim());
  }

  if (!liScriptLoaded && isConfiguredValue(LINKEDIN_PARTNER_ID, 'LINKEDIN_PARTNER_ID')) {
    liScriptLoaded = true;
    window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
    window._linkedin_data_partner_ids.push(LINKEDIN_PARTNER_ID.trim());

    const liScript = document.createElement('script');
    liScript.async = true;
    liScript.src = 'https://snap.licdn.com/li.lms-analytics/insight.min.js';
    document.head.appendChild(liScript);
  }
}

export function applyDeniedConsent(): void {
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }
}

export function trackConversion(consentState: ConsentStatus, lang: Lang): void {
  if (consentState !== 'accepted') return;
  if (typeof window.gtag === 'function' && isConfiguredValue(GA4_ID, 'GA4_ID')) {
    window.gtag('event', 'generate_lead', {
      event_category: 'pilot_call',
      event_label: 'payltr_offer',
      language: lang,
    });
  }
  if (
    typeof window.lintrk === 'function' &&
    isConfiguredValue(LINKEDIN_PARTNER_ID, 'LINKEDIN_PARTNER_ID')
  ) {
    window.lintrk('track', { conversion_id: LINKEDIN_PARTNER_ID.trim() });
  }
}
