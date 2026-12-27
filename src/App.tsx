import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  BarChart3,
  CalendarClock,
  DollarSign,
  Globe,
  Megaphone,
  Package,
  Receipt,
  Shield,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { CookieBanner } from './components/CookieBanner';
import { DashboardVisual } from './components/DashboardVisual';
import { LiveTranslatorWidget } from './components/LiveTranslatorWidget';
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

const GAP_ICONS = [Package, Receipt, Megaphone, Globe];
const SOLUTION_ICONS = [Wallet, CalendarClock, BarChart3, Activity];
const REVENUE_ICONS = [DollarSign, Users, Shield, Sparkles];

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

    // Keep any existing query params (such as segment/UTM) intact in the URL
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
            <a href="#gap" className="nav-link">
              {dict.nav.gap}
            </a>
            <a href="#solution" className="nav-link">
              {dict.nav.solution}
            </a>
            <a href="#calculator" className="nav-link" onClick={handleScrollToCalculator}>
              {dict.nav.calculator}
            </a>
            <a href="#revenue" className="nav-link">
              {dict.nav.revenue}
            </a>
            <a href="#how-it-works" className="nav-link">
              {dict.nav.howItWorks}
            </a>
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label={dict.langSwitchAriaLabel}>
              <button
                type="button"
                className={`lang-btn${lang === 'nl' ? ' is-active' : ''}`}
                aria-pressed={lang === 'nl'}
                onClick={() => handleLanguageSwitch('nl')}
              >
                NL
              </button>
              <span className="lang-sep" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                className={`lang-btn${lang === 'en' ? ' is-active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => handleLanguageSwitch('en')}
              >
                EN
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
        {/* 01. Hero + Problem-to-Offer Band + Dashboard Visual */}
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
                  <p className="hero-subline">{dict.hero.subhead}</p>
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

              {/* Page 2 Key Highlights */}
              <div className="hero-stat-grid" aria-label="Key figures">
                {dict.pageTwoStats.map((stat) => (
                  <div key={stat.value} className="hero-stat-card">
                    <span className="hero-stat-value">{stat.value}</span>
                    <span className="hero-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* Problem to Offer Band */}
              <div className="band-grid" aria-label="Problem and offer">
                <article className="band-card">
                  <h2 className="band-card-title">{dict.band.problemTitle}</h2>
                  <ul className="band-list">
                    {dict.band.problemItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>

                <article className="band-card band-card-offer">
                  <h2 className="band-card-title">{dict.band.offerTitle}</h2>
                  <ul className="band-list">
                    {dict.band.offerItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>

              {/* Wide dashboard visual with animated blue horizon glow & Illustrative label */}
              <DashboardVisual dict={dict} />
            </div>
          </div>
        </section>

        {/* Proof Strip (one statistic only) */}
        <section className="proof-strip" aria-label="Market statistic">
          <div className="container">
            <p className="proof-strip-text">{dict.proof.stat}</p>
          </div>
        </section>

        {/* Interactive Revenue Calculator */}
        <RevenueCalculator dict={dict} lang={lang} />

        {/* 02. Growth creates a financing gap */}
        <section className="section section-white" id="gap">
          <div className="container">
            <div className="section-header reveal">
              <p className="section-eyebrow">{dict.gap.eyebrow}</p>
              <h2>{dict.gap.heading}</h2>
              <p className="section-intro">{dict.gap.intro}</p>
            </div>

            <div className="value-grid">
              {dict.gap.cards.map((text, idx) => {
                const Icon = GAP_ICONS[idx];
                return (
                  <article key={text} className="card hover-lift reveal">
                    <span className="icon-box" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <p className="card-compact-text">{text}</p>
                  </article>
                );
              })}
            </div>

            <article className="wide-card reveal">
              <h3>{dict.gap.limitationsTitle}</h3>
              <p>{dict.gap.limitationsBody}</p>
            </article>
          </div>
        </section>

        {/* 03. Give merchants more ways to finance growth */}
        <section className="section section-subtle" id="solution">
          <div className="container">
            <div className="section-header reveal">
              <p className="section-eyebrow">{dict.solution.eyebrow}</p>
              <h2>{dict.solution.heading}</h2>
              <p className="section-intro">{dict.solution.intro}</p>
            </div>

            <div className="value-grid">
              {dict.solution.cards.map((card, idx) => {
                const Icon = SOLUTION_ICONS[idx];
                return (
                  <article key={card.title} className="card hover-lift reveal">
                    <div className="card-top">
                      <span className="step-index">{`0${idx + 1}`}</span>
                      <span className="icon-box" aria-hidden="true">
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                    </div>
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 04. Turn merchant relationships into new revenue opportunities */}
        <section className="section section-white" id="revenue">
          <div className="container">
            <div className="section-header reveal">
              <p className="section-eyebrow">{dict.revenue.eyebrow}</p>
              <h2>{dict.revenue.heading}</h2>
              <p className="section-intro">{dict.revenue.intro}</p>
            </div>

            <div className="value-grid">
              {dict.revenue.cards.map((card, idx) => {
                const Icon = REVENUE_ICONS[idx];
                return (
                  <article key={card.title} className="card hover-lift reveal">
                    <span className="icon-box" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </article>
                );
              })}
            </div>

            <p className="section-closing-bar reveal">{dict.revenue.closing}</p>
          </div>
        </section>

        {/* 05. Live in three steps */}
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

        {/* 06. Final CTA & Form */}
        <section className="section section-white" id="pilot-form">
          <div className="container">
            <div className="form-layout">
              <div className="form-intro reveal">
                <p className="section-eyebrow">{dict.cta.eyebrow}</p>
                <h2>{dict.cta.heading}</h2>
                <p className="form-lead">{dict.cta.body}</p>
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
    </>
  );
}
