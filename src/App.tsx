import { useEffect, useRef, useState } from 'react';
import { CookieBanner } from './components/CookieBanner';
import { DashboardVisual } from './components/DashboardVisual';
import { LiveTranslatorWidget } from './components/LiveTranslatorWidget';
import { N8nChatBubble } from './components/N8nChatBubble';
import { PartnerForm } from './components/PartnerForm';
import { RevenueCalculator } from './components/RevenueCalculator';
import { BOOKING_URL, COOKIE_URL, PRIVACY_URL, isRealWebUrl } from './config/constants';
import { TRANSLATIONS, type Lang } from './config/translations';
import {
  applyDeniedConsent,
  detectInitialLang,
  ensureConsentModeDefault,
  loadConsentedAnalytics,
  readStoredConsent,
  writeStoredConsent,
  writeStoredLang,
  type ConsentStatus,
} from './utils/consent';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectInitialLang());
  const [isScrolled, setIsScrolled] = useState(false);
  const [consentState, setConsentState] = useState<ConsentStatus>(null);
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);
  const [stepsActive, setStepsActive] = useState(false);

  const stepsRef = useRef<HTMLDivElement | null>(null);
  const dict = TRANSLATIONS[lang];

  // Sync HTML lang attribute, title, and meta tags on language changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dict.metaTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.metaDescription);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', dict.ogTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', dict.ogDescription);
  }, [lang, dict]);

  // Initialize cookie consent state
  useEffect(() => {
    ensureConsentModeDefault();
    const stored = readStoredConsent();
    setConsentState(stored);

    if (stored === 'accepted') {
      setCookieBannerVisible(false);
      loadConsentedAnalytics();
    } else if (stored === 'declined') {
      setCookieBannerVisible(false);
      applyDeniedConsent();
    } else {
      setCookieBannerVisible(true);
    }
  }, []);

  // Toggle body padding class while cookie banner is visible
  useEffect(() => {
    document.body.classList.toggle('has-cookie-banner', cookieBannerVisible);
    return () => {
      document.body.classList.remove('has-cookie-banner');
    };
  }, [cookieBannerVisible]);

  // Sticky header backdrop on scroll
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll fade-up reveals and 3-step progress bar animation
  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveals = Array.from(document.querySelectorAll('.reveal'));

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      setStepsActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));

    let stepsObserver: IntersectionObserver | null = null;
    if (stepsRef.current) {
      stepsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setStepsActive(true);
              stepsObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      stepsObserver.observe(stepsRef.current);
    }

    return () => {
      observer.disconnect();
      stepsObserver?.disconnect();
    };
  }, []);

  const handleLanguageSwitch = (nextLang: Lang) => {
    if (nextLang === lang) return;
    setLang(nextLang);
    writeStoredLang(nextLang);

    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // Ignore history API restrictions
    }
  };

  const handleScrollToCalculator = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const calcSection = document.getElementById('calculator');
    if (calcSection) {
      calcSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAcceptCookies = () => {
    setConsentState('accepted');
    writeStoredConsent('accepted');
    setCookieBannerVisible(false);
    loadConsentedAnalytics();
  };

  const handleDeclineCookies = () => {
    setConsentState('declined');
    writeStoredConsent('declined');
    setCookieBannerVisible(false);
    applyDeniedConsent();
  };

  const handleOpenCookieSettings = () => {
    setCookieBannerVisible(true);
    window.setTimeout(() => {
      document.getElementById('cookie-accept-btn')?.focus();
    }, 30);
  };

  const privacyHref = isRealWebUrl(PRIVACY_URL, 'PRIVACY_URL')
    ? PRIVACY_URL.trim()
    : 'https://payltr.eu/privacybeleid/';
  const cookieHref = isRealWebUrl(COOKIE_URL, 'COOKIE_URL')
    ? COOKIE_URL.trim()
    : 'https://payltr.eu/cookiebeleid/';
  const bookingHref = isRealWebUrl(BOOKING_URL, 'BOOKING_URL')
    ? BOOKING_URL.trim()
    : '#pilot-form';

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`} id="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-link" aria-label={dict.brandAriaLabel}>
            <span className="brand-wordmark">
              payltr
              <span className="brand-wordmark-dot" aria-hidden="true" />
            </span>
          </a>

          <nav className="site-nav" aria-label={dict.navAriaLabel}>
            <a href="#advantage" className="nav-link">
              {dict.nav.advantage}
            </a>
            <a href="#how-it-works" className="nav-link">
              {dict.nav.howItWorks}
            </a>
            <a href="#calculator" className="nav-link" onClick={handleScrollToCalculator}>
              {dict.nav.calculator}
            </a>
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label={dict.langSwitchAriaLabel}>
              <button
                type="button"
                className={`lang-btn${lang === 'en' ? ' is-active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => handleLanguageSwitch('en')}
              >
                EN
              </button>
              <span className="lang-sep" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                className={`lang-btn${lang === 'nl' ? ' is-active' : ''}`}
                aria-pressed={lang === 'nl'}
                onClick={() => handleLanguageSwitch('nl')}
              >
                NL
              </button>
            </div>
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener"
              className="btn btn-header"
              id="header-cta"
            >
              {dict.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* A. Hero + B. The Problem & The PayLTR Advantage + Active Dashboard Preview */}
        <section className="hero" id="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="container hero-container">
            <div className="hero-stack">
              <div className="hero-content">
                <p className="hero-kicker">{dict.hero.pill}</p>
                <h1>
                  <span>{dict.hero.headlineLead}</span>{' '}
                  <span className="text-primary">{dict.hero.headlineAccent}</span>
                </h1>
                <div className="hero-sublines">
                  <p className="hero-subline">
                    {dict.hero.subheadPrefix}
                    <strong className="hero-subline-strong">
                      {dict.hero.subheadHighlight1}
                    </strong>
                    {dict.hero.subheadMiddle}
                    <strong className="hero-subline-strong">
                      {dict.hero.subheadHighlight2}
                    </strong>
                    {dict.hero.subheadSuffix}
                  </p>
                </div>

                <div className="hero-actions">
                  <a
                    href={bookingHref}
                    target="_blank"
                    rel="noopener"
                    className="btn btn-primary btn-lg"
                    id="hero-booking-link"
                  >
                    {dict.hero.ctaPrimary}
                  </a>
                  <a
                    href="#calculator"
                    id="hero-calc-link"
                    className="btn btn-hero-secondary btn-lg"
                    onClick={handleScrollToCalculator}
                  >
                    {dict.hero.ctaSecondary}
                  </a>
                </div>

                <p className="hero-trust-line">{dict.hero.trustLine}</p>
              </div>

              {/* B. The Problem & The PayLTR Advantage */}
              <div className="band-grid" id="advantage" aria-label="The Problem and The Solution">
                <article className="band-card">
                  <h2 className="band-card-title">{dict.band.problemTitle}</h2>
                  <ul className="band-list">
                    {dict.band.problemItems.map((item) => (
                      <li key={item.title}>
                        <strong className="band-item-title">{item.title}</strong> {item.body}
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="band-card band-card-offer">
                  <h2 className="band-card-title">{dict.band.offerTitle}</h2>
                  <ul className="band-list">
                    {dict.band.offerItems.map((item) => (
                      <li key={item.title}>
                        <strong className="band-item-title">{item.title}</strong> {item.body}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>

              {/* Active Dashboard Preview (labeled Example / Voorbeeld) */}
              <DashboardVisual dict={dict} />
            </div>
          </div>
        </section>

        {/* Interactive Revenue Calculator */}
        <RevenueCalculator dict={dict} lang={lang} />

        {/* C. How It Works */}
        <section className="section section-subtle" id="how-it-works">
          <div className="container">
            <div className="section-header reveal">
              <p className="section-eyebrow">{dict.steps.eyebrow}</p>
              <h2>{dict.steps.heading}</h2>
            </div>

            <div
              className={`steps-wrapper${stepsActive ? ' is-active' : ''}`}
              id="steps-progress"
              ref={stepsRef}
            >
              <div className="steps-track" aria-hidden="true">
                <div className="steps-track-fill" />
              </div>

              <div className="three-col-grid steps-grid">
                {dict.steps.items.map((step, idx) => (
                  <article key={step.title} className="card step-card hover-lift reveal">
                    <div className="step-node">{`0${idx + 1}`}</div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* D. Bottom Call-to-Action & Partner Form */}
        <section className="section section-white" id="pilot-form">
          <div className="container">
            <div className="form-layout">
              <div className="form-intro reveal">
                <p className="section-eyebrow">{dict.cta.eyebrow}</p>
                <h2>{dict.cta.heading}</h2>
                <p className="form-lead">{dict.cta.body}</p>
                <div className="cta-booking-wrap">
                  <a
                    href={bookingHref}
                    target="_blank"
                    rel="noopener"
                    className="btn btn-primary btn-lg"
                    id="bottom-booking-link"
                  >
                    {dict.cta.button}
                  </a>
                </div>
              </div>

              <PartnerForm
                dict={dict}
                lang={lang}
                consentState={consentState}
                highlightGuideNote={false}
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-top-row">
            <p className="footer-brand">{dict.footer.brand}</p>
            <div className="footer-links">
              <a href="mailto:info@payltr.eu">{dict.footer.contact}</a>
              <span aria-hidden="true">·</span>
              <a
                href="https://www.linkedin.com/company/payltr/"
                target="_blank"
                rel="noopener"
              >
                {dict.footer.linkedin}
              </a>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                className="footer-link-btn"
                id="cookie-settings-btn"
                onClick={handleOpenCookieSettings}
              >
                {dict.footer.cookieSettings}
              </button>
              <span aria-hidden="true">·</span>
              <a href={privacyHref} id="footer-privacy-link" target="_blank" rel="noopener">
                {dict.footer.privacy}
              </a>
              <span aria-hidden="true">·</span>
              <a href={cookieHref} id="footer-cookie-link" target="_blank" rel="noopener">
                {dict.footer.cookiePolicy}
              </a>
            </div>
          </div>
          <p className="footer-disclaimer">{dict.footer.disclaimer}</p>
        </div>
      </footer>

      <CookieBanner
        dict={dict}
        visible={cookieBannerVisible}
        onAccept={handleAcceptCookies}
        onDecline={handleDeclineCookies}
      />

      <LiveTranslatorWidget dict={dict} lang={lang} />

      <N8nChatBubble />
    </>
  );
}
