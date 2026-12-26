import { COOKIE_URL, PRIVACY_URL, isRealWebUrl } from '../config/constants';
import type { CopyDictionary } from '../config/translations';

interface CookieBannerProps {
  dict: CopyDictionary;
  visible: boolean;
  onAccept: () => void;
  onDecline: () => void;
}

export function CookieBanner({ dict, visible, onAccept, onDecline }: CookieBannerProps) {
  const privacyHref = isRealWebUrl(PRIVACY_URL, 'PRIVACY_URL')
    ? PRIVACY_URL.trim()
    : 'https://payltr.eu/privacybeleid/';
  const cookieHref = isRealWebUrl(COOKIE_URL, 'COOKIE_URL')
    ? COOKIE_URL.trim()
    : 'https://payltr.eu/cookiebeleid/';

  if (!visible) return null;

  return (
    <div
      className="cookie-banner"
      id="cookie-banner"
      role="dialog"
      aria-modal="false"
      aria-label={dict.cookieDialogAriaLabel}
      aria-describedby="cookie-banner-text"
    >
      <div className="cookie-banner-inner">
        <p className="cookie-banner-text" id="cookie-banner-text">
          {dict.cookie.text}
        </p>
        <div className="cookie-banner-actions">
          <div className="cookie-banner-buttons">
            <button
              type="button"
              className="btn btn-cookie"
              id="cookie-accept-btn"
              onClick={onAccept}
            >
              {dict.cookie.accept}
            </button>
            <button
              type="button"
              className="btn btn-cookie"
              id="cookie-decline-btn"
              onClick={onDecline}
            >
              {dict.cookie.decline}
            </button>
          </div>
          <div className="cookie-banner-links">
            <a
              href={privacyHref}
              id="cookie-privacy-link"
              className="cookie-privacy-link"
              target="_blank"
              rel="noopener"
            >
              {dict.cookie.privacy}
            </a>
            <span className="cookie-link-sep" aria-hidden="true">
              ·
            </span>
            <a
              href={cookieHref}
              id="cookie-policy-link"
              className="cookie-privacy-link"
              target="_blank"
              rel="noopener"
            >
              {dict.cookie.cookiePolicy}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
