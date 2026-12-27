export type Lang = 'en' | 'nl';

export interface BandItem {
  title: string;
  body: string;
}

export interface CopyDictionary {
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  brandAriaLabel: string;
  navAriaLabel: string;
  langSwitchAriaLabel: string;
  dashboardAlt: string;
  cookieDialogAriaLabel: string;
  nav: {
    advantage: string;
    calculator: string;
    howItWorks: string;
    cta: string;
  };
  hero: {
    pill: string;
    headlineLead: string;
    headlineAccent: string;
    subheadPrefix: string;
    subheadHighlight1: string;
    subheadMiddle: string;
    subheadHighlight2: string;
    subheadSuffix: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustLine: string;
    illustrative: string;
  };
  dashboard: {
    title: string;
    headerTitle: string;
    alertLabel: string;
    alertText: string;
    offerLabel: string;
    offerAmount: string;
    offerSuffix: string;
    cta: string;
    cashSignalLabel: string;
    cashSignalValue: string;
    pauseLabel: string;
    pauseValue: string;
  };
  band: {
    problemTitle: string;
    problemItems: [BandItem, BandItem, BandItem];
    offerTitle: string;
    offerItems: [BandItem, BandItem, BandItem];
  };
  calculator: {
    eyebrow: string;
    heading: string;
    intro: string;
    merchantsLabel: string;
    adoptionLabel: string;
    dealsLabel: string;
    volumeLabel: string;
    tierLabel: string;
    tierSuffix: string;
    perDealLabel: string;
    revenueLabel: string;
    tier1Range: string;
    tier2Range: string;
    tier3Range: string;
    disclaimer: string;
  };
  steps: {
    eyebrow: string;
    heading: string;
    items: [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
    ];
  };
  cta: {
    eyebrow: string;
    heading: string;
    body: string;
    button: string;
  };
  form: {
    title: string;
    guideSubtitle: string;
    labelNaam: string;
    labelEmail: string;
    labelBedrijf: string;
    labelWebsite: string;
    labelPlatformType: string;
    labelMerchants: string;
    selectPlaceholder: string;
    platformPsp: string;
    platformEcom: string;
    platformErp: string;
    platformFintech: string;
    platformOther: string;
    merchantsUnder100: string;
    merchants100to1k: string;
    merchants1kto10k: string;
    merchantsOver10k: string;
    consentPrefix: string;
    consentLink: string;
    consentSuffix: string;
    agreementPrefix: string;
    agreementLink: string;
    agreementSuffix: string;
    submit: string;
    submitting: string;
    submitError: string;
    footnote: string;
    errors: {
      naamRequired: string;
      emailRequired: string;
      emailInvalid: string;
      bedrijfRequired: string;
      websiteRequired: string;
      websiteInvalid: string;
      platformRequired: string;
      merchantsRequired: string;
      consentRequired: string;
      agreementRequired: string;
    };
  };
  success: {
    heading: string;
    body: string;
    bookingCta: string;
    guideCta: string;
  };
  footer: {
    brand: string;
    contact: string;
    linkedin: string;
    cookieSettings: string;
    privacy: string;
    cookiePolicy: string;
    disclaimer: string;
  };
  cookie: {
    text: string;
    accept: string;
    decline: string;
    privacy: string;
    cookiePolicy: string;
  };
  translator: {
    openLabel: string;
    title: string;
    subtitle: string;
    targetLangLabel: string;
    voiceLabel: string;
    mirrorVoice: string;
    startBtn: string;
    stopBtn: string;
    connecting: string;
    listening: string;
    idle: string;
    errorPrefix: string;
    micDenied: string;
    inputHeading: string;
    outputHeading: string;
    emptyTranscript: string;
    closeAria: string;
  };
}

export const TRANSLATIONS: Record<Lang, CopyDictionary> = {
  en: {
    metaTitle: 'PayLTR | Your merchants are growing. Is their cashflow keeping up?',
    metaDescription:
      'Combine real-time cashflow triggers, live accounting sync, and embedded working capital with up to 120 days before the first repayment—so your merchants can fund inventory and ads on time without you becoming a lender.',
    ogTitle: 'PayLTR | Your merchants are growing. Is their cashflow keeping up?',
    ogDescription:
      'Combine real-time cashflow triggers, live accounting sync, and embedded working capital with up to 120 days before the first repayment—so your merchants can fund inventory and ads on time without you becoming a lender.',
    brandAriaLabel: 'PayLTR home',
    navAriaLabel: 'Page navigation',
    langSwitchAriaLabel: 'Language switch',
    dashboardAlt:
      'PayLTR dashboard example: live cashflow trigger for Apex E-Commerce B.V. with € 35.000 working capital offer and first repayment in 120 days',
    cookieDialogAriaLabel: 'Cookie preferences',
    nav: {
      advantage: 'Advantage',
      howItWorks: 'How it works',
      calculator: 'Calculator',
      cta: 'Plan a pilot call',
    },
    hero: {
      pill: 'For e-commerce platforms & ecosystems',
      headlineLead: 'Your merchants are growing.',
      headlineAccent: 'Is their cashflow keeping up?',
      subheadPrefix: 'Combine ',
      subheadHighlight1: 'real-time cashflow triggers',
      subheadMiddle: ', live accounting sync, and embedded working capital with ',
      subheadHighlight2: 'up to 120 days before the first repayment',
      subheadSuffix:
        '—so your merchants can fund inventory and ads on time without you becoming a lender.',
      ctaPrimary: 'Plan a pilot call',
      ctaSecondary: 'Calculate your revenue →',
      trustLine:
        'Built for Dutch SMEs · Live Bank & Accounting Sync · Up to 120 Days Payment Pause · Up to EUR 500k (24h Decision)',
      illustrative: 'Example',
    },
    dashboard: {
      title: 'Dashboard',
      headerTitle: 'Live Cashflow Trigger — Apex E-Commerce B.V.',
      alertLabel: 'Alert',
      alertText: 'Projected inventory & ad-spend shortfall of -€ 28.500 in 18 days.',
      offerLabel: 'Available Offer',
      offerAmount: 'Unlock € 35.000 working capital',
      offerSuffix: 'First repayment in 120 days.',
      cta: 'Activate Funding →',
      cashSignalLabel: 'Shortfall detected',
      cashSignalValue: '-€ 28.500',
      pauseLabel: 'First repayment',
      pauseValue: '120 days',
    },
    band: {
      problemTitle: 'The Problem (The Working Capital Gap)',
      problemItems: [
        {
          title: '1. Inventory & Supplier Prepayments:',
          body: 'Merchants pay suppliers weeks or months before stock arrives and sells through.',
        },
        {
          title: '2. Ad-Spend & Seasonal Peaks:',
          body: 'Scaling Meta, Google, or Q4 campaigns requires upfront cash before payout cycles clear.',
        },
        {
          title: '3. Reactive, Late Financing:',
          body: 'Without live visibility, merchants apply too late when cash is already tight.',
        },
      ],
      offerTitle: 'The Solution (The PayLTR Advantage)',
      offerItems: [
        {
          title: '1. Live Bank & Accounting Sync:',
          body: 'PayLTR connects to bank and accounting software to spot cashflow dips weeks in advance.',
        },
        {
          title: '2. Up to 120 Days Before First Repayment:',
          body: 'Merchants access up to EUR 500k with up to 120 days deferral—selling stock before repaying.',
        },
        {
          title: '3. Zero Lending Risk for Your Platform:',
          body: 'Embed natively and earn recurring revenue share while PayLTR handles underwriting and routing.',
        },
      ],
    },
    calculator: {
      eyebrow: 'Revenue calculator',
      heading: 'Estimate your yearly partner revenue',
      intro:
        'Adjust your active merchant count and expected annual adoption to see funded volume and your partner share tier.',
      merchantsLabel: 'Active merchants',
      adoptionLabel: 'Merchants taking funding per year',
      dealsLabel: 'Funded deals per year',
      volumeLabel: 'Working capital unlocked',
      tierLabel: 'Partner share tier',
      tierSuffix: 'tier',
      perDealLabel: 'per deal',
      revenueLabel: 'Estimated yearly partner revenue',
      tier1Range: 'Under EUR 250k',
      tier2Range: 'EUR 250k – 1M',
      tier3Range: 'Above EUR 1M',
      disclaimer:
        'Estimate only, based on an average loan of EUR 7,000. The partner share is calculated on Net Revenue actually received by PayLTR per Eligible Loan, not on the loan principal.',
    },
    steps: {
      eyebrow: 'How it works',
      heading: 'How It Works',
      items: [
        {
          title: 'Step 1 — Connect & Monitor:',
          body: 'Merchants link their bank and accounting tools in 2 minutes inside your platform.',
        },
        {
          title: 'Step 2 — Automated Cashflow Trigger:',
          body: 'PayLTR detects an upcoming inventory or ad-spend gap and surfaces a pre-qualified working capital offer.',
        },
        {
          title: 'Step 3 — Fund & Defer for up to 120 Days:',
          body: 'Typical decision within 24 hours; repayments only start after up to 120 days.',
        },
      ],
    },
    cta: {
      eyebrow: 'Get started',
      heading: 'Turn merchant cashflow bottlenecks into platform growth.',
      body: 'Launch a low-friction pilot with zero balance-sheet exposure and give your merchants the breathing room to scale.',
      button: 'Plan a pilot call',
    },
    form: {
      title: 'Plan a pilot call',
      guideSubtitle: 'Fill in your details and we send you the guide.',
      labelNaam: 'Name',
      labelEmail: 'Work email',
      labelBedrijf: 'Company',
      labelWebsite: 'Website',
      labelPlatformType: 'Platform type',
      labelMerchants: 'Estimated merchants on your platform',
      selectPlaceholder: 'Select an option',
      platformPsp: 'Payment provider (PSP)',
      platformEcom: 'E-commerce platform',
      platformErp: 'Accounting, ERP or WMS',
      platformFintech: 'Fintech or bank',
      platformOther: 'Other',
      merchantsUnder100: 'Under 100',
      merchants100to1k: '100 to 1,000',
      merchants1kto10k: '1,000 to 10,000',
      merchantsOver10k: 'More than 10,000',
      consentPrefix:
        'I agree that PayLTR may contact me and process my details in accordance with the ',
      consentLink: 'privacy policy',
      consentSuffix: '.',
      agreementPrefix: 'I accept the ',
      agreementLink: 'PayLTR Partner Agreement',
      agreementSuffix: '.',
      submit: 'Plan a pilot call',
      submitting: 'Submitting...',
      submitError:
        'Something went wrong while sending your details. Please check your connection and try again.',
      footnote: '',
      errors: {
        naamRequired: 'Please enter your name.',
        emailRequired: 'Please enter your work email.',
        emailInvalid: 'Please enter a valid work email.',
        bedrijfRequired: 'Please enter your company name.',
        websiteRequired: 'Please enter your website.',
        websiteInvalid: 'Please enter a valid website.',
        platformRequired: 'Please select your platform type.',
        merchantsRequired: 'Please select an estimate.',
        consentRequired: 'Please accept the privacy policy.',
        agreementRequired: 'Please accept the PayLTR Partner Agreement.',
      },
    },
    success: {
      heading: 'Thank you!',
      body: 'We have received your details. We will contact you within one business day to plan your pilot call.',
      bookingCta: 'Plan a partner meeting',
      guideCta: 'Get the partner guide',
    },
    footer: {
      brand:
        'PayLTR | Embedded Financing & Financial Intelligence Infrastructure · KvK 98830309',
      contact: 'Contact',
      linkedin: 'LinkedIn',
      cookieSettings: 'Cookie settings',
      privacy: 'Privacy policy',
      cookiePolicy: 'Cookie policy',
      disclaimer:
        'PayLTR is not a lender. Financing is provided by a financing partner and is subject to eligibility, assessment, approval and applicable terms. Partner revenue is subject to a separate agreement.',
    },
    cookie: {
      text: 'We use cookies to measure how the page is used and to improve our ads. You choose.',
      accept: 'Accept all',
      decline: 'Decline all',
      privacy: 'Privacy policy',
      cookiePolicy: 'Cookie policy',
    },
    translator: {
      openLabel: 'Live voice translator',
      title: 'Live Call Translator',
      subtitle: 'Real-time speech-to-speech translation for international partner calls.',
      targetLangLabel: 'Translate speech into',
      voiceLabel: 'Output voice',
      mirrorVoice: "Mirror speaker's voice",
      startBtn: 'Start translating',
      stopBtn: 'Stop session',
      connecting: 'Connecting...',
      listening: 'Listening live',
      idle: 'Ready',
      errorPrefix: 'Connection error: ',
      micDenied: 'Microphone permission is required for live voice translation.',
      inputHeading: 'Heard',
      outputHeading: 'Translated',
      emptyTranscript: 'Speak into your microphone to hear and see live translation.',
      closeAria: 'Close live translator',
    },
  },
  nl: {
    metaTitle: 'PayLTR | Je merchants groeien. Groeit hun cashflow mee?',
    metaDescription:
      'Combineer realtime cashflow-triggers, live boekhoudkoppeling en embedded werkkapitaal met tot 120 dagen vóór de eerste aflossing—zodat je merchants voorraad en advertenties op tijd kunnen financieren zonder dat jij kredietverstrekker wordt.',
    ogTitle: 'PayLTR | Je merchants groeien. Groeit hun cashflow mee?',
    ogDescription:
      'Combineer realtime cashflow-triggers, live boekhoudkoppeling en embedded werkkapitaal met tot 120 dagen vóór de eerste aflossing—zodat je merchants voorraad en advertenties op tijd kunnen financieren zonder dat jij kredietverstrekker wordt.',
    brandAriaLabel: 'PayLTR startpagina',
    navAriaLabel: 'Paginanavigatie',
    langSwitchAriaLabel: 'Taalkeuze',
    dashboardAlt:
      'PayLTR dashboardvoorbeeld: live cashflow-trigger voor Apex E-Commerce B.V. met € 35.000 werkkapitaal en eerste aflossing over 120 dagen',
    cookieDialogAriaLabel: 'Cookievoorkeuren',
    nav: {
      advantage: 'Voordeel',
      howItWorks: 'Zo werkt het',
      calculator: 'Calculator',
      cta: 'Plan een pilotgesprek',
    },
    hero: {
      pill: 'Voor e-commerceplatforms & ecosystemen',
      headlineLead: 'Je merchants groeien.',
      headlineAccent: 'Groeit hun cashflow mee?',
      subheadPrefix: 'Combineer ',
      subheadHighlight1: 'realtime cashflow-triggers',
      subheadMiddle: ', live boekhoudkoppeling en embedded werkkapitaal met ',
      subheadHighlight2: 'tot 120 dagen vóór de eerste aflossing',
      subheadSuffix:
        '—zodat je merchants voorraad en advertenties op tijd kunnen financieren zonder dat jij kredietverstrekker wordt.',
      ctaPrimary: 'Plan een pilotgesprek',
      ctaSecondary: 'Bereken je opbrengst →',
      trustLine:
        'Gebouwd voor het Nederlandse mkb · Live bank- & boekhoudkoppeling · Tot 120 dagen betaalpauze · Tot EUR 500k (24u besluit)',
      illustrative: 'Voorbeeld',
    },
    dashboard: {
      title: 'Dashboard',
      headerTitle: 'Live cashflow-trigger — Apex E-Commerce B.V.',
      alertLabel: 'Melding',
      alertText: 'Verwacht voorraad- en advertentietekort van -€ 28.500 over 18 dagen.',
      offerLabel: 'Beschikbaar aanbod',
      offerAmount: 'Speel € 35.000 werkkapitaal vrij',
      offerSuffix: 'Eerste aflossing over 120 dagen.',
      cta: 'Financiering activeren →',
      cashSignalLabel: 'Tekort gedetecteerd',
      cashSignalValue: '-€ 28.500',
      pauseLabel: 'Eerste aflossing',
      pauseValue: '120 dagen',
    },
    band: {
      problemTitle: 'Het probleem (de werkkapitaalkloof)',
      problemItems: [
        {
          title: '1. Vooruitbetaling van voorraad & leveranciers:',
          body: 'Merchants betalen leveranciers weken of maanden voordat de voorraad binnenkomt en verkocht wordt.',
        },
        {
          title: '2. Advertentiebudget & seizoenspieken:',
          body: 'Het opschalen van Meta-, Google- of Q4-campagnes vraagt vooraf kapitaal voordat uitbetalingen binnen zijn.',
        },
        {
          title: '3. Reactieve, late financiering:',
          body: 'Zonder live inzicht vragen merchants pas financiering aan wanneer de cashflow al krap is.',
        },
      ],
      offerTitle: 'De oplossing (het PayLTR-voordeel)',
      offerItems: [
        {
          title: '1. Live bank- & boekhoudkoppeling:',
          body: 'PayLTR koppelt met bank- en boekhoudsoftware om cashflowdips weken vooruit te signaleren.',
        },
        {
          title: '2. Tot 120 dagen vóór de eerste aflossing:',
          body: 'Merchants krijgen toegang tot EUR 500k met tot 120 dagen uitstel—eerst voorraad verkopen, dan aflossen.',
        },
        {
          title: '3. Geen kredietrisico voor jouw platform:',
          body: 'Integreer native en verdien doorlopende revenue share terwijl PayLTR de beoordeling en routering regelt.',
        },
      ],
    },
    calculator: {
      eyebrow: 'Opbrengstcalculator',
      heading: 'Bereken je jaarlijkse partneropbrengst',
      intro:
        'Pas het aantal actieve merchants en het verwachte jaarlijkse gebruik aan om het gefinancierde volume en jouw staffel te zien.',
      merchantsLabel: 'Actieve merchants',
      adoptionLabel: 'Merchants die per jaar financiering afnemen',
      dealsLabel: 'Gefinancierde leningen per jaar',
      volumeLabel: 'Vrijgespeeld werkkapitaal',
      tierLabel: 'Partner-aandeelstaffel',
      tierSuffix: 'staffel',
      perDealLabel: 'per lening',
      revenueLabel: 'Geschatte jaarlijkse partneropbrengst',
      tier1Range: 'Onder EUR 250k',
      tier2Range: 'EUR 250k – 1M',
      tier3Range: 'Boven EUR 1M',
      disclaimer:
        'Alleen een schatting, gebaseerd op een gemiddelde lening van EUR 7.000. Het partneraandeel wordt berekend over de netto-omzet die PayLTR daadwerkelijk ontvangt per kwalificerende lening, niet over de hoofdsom van de lening.',
    },
    steps: {
      eyebrow: 'Zo werkt het',
      heading: 'Zo werkt het',
      items: [
        {
          title: 'Stap 1 — Koppelen & monitoren:',
          body: 'Merchants koppelen hun bank- en boekhoudtools in 2 minuten binnen jouw platform.',
        },
        {
          title: 'Stap 2 — Automatische cashflow-trigger:',
          body: 'PayLTR herkent een aankomend voorraad- of advertentietekort en toont een vooraf gekwalificeerd werkkapitaalaanbod.',
        },
        {
          title: 'Stap 3 — Financieren & tot 120 dagen uitstel:',
          body: 'Meestal binnen 24 uur een besluit; aflossen start pas na maximaal 120 dagen.',
        },
      ],
    },
    cta: {
      eyebrow: 'Aan de slag',
      heading: 'Zet cashflowknelpunten van merchants om in platformgroei.',
      body: 'Start een laagdrempelige pilot zonder balansrisico en geef je merchants de ademruimte om op te schalen.',
      button: 'Plan een pilotgesprek',
    },
    form: {
      title: 'Plan een pilotgesprek',
      guideSubtitle: 'Vul je gegevens in en we sturen je de gids.',
      labelNaam: 'Naam',
      labelEmail: 'Zakelijk e-mailadres',
      labelBedrijf: 'Bedrijf',
      labelWebsite: 'Website',
      labelPlatformType: 'Type platform',
      labelMerchants: 'Geschat aantal merchants op je platform',
      selectPlaceholder: 'Kies een optie',
      platformPsp: 'Payment provider (PSP)',
      platformEcom: 'E-commerceplatform',
      platformErp: 'Boekhoud-, ERP- of WMS-software',
      platformFintech: 'Fintech of bank',
      platformOther: 'Anders',
      merchantsUnder100: 'Minder dan 100',
      merchants100to1k: '100 tot 1.000',
      merchants1kto10k: '1.000 tot 10.000',
      merchantsOver10k: 'Meer dan 10.000',
      consentPrefix:
        'Ik ga ermee akkoord dat PayLTR contact met mij opneemt en mijn gegevens verwerkt volgens het ',
      consentLink: 'privacybeleid',
      consentSuffix: '.',
      agreementPrefix: 'Ik accepteer de ',
      agreementLink: 'PayLTR Partnerovereenkomst',
      agreementSuffix: '.',
      submit: 'Plan een pilotgesprek',
      submitting: 'Bezig met versturen...',
      submitError:
        'Er ging iets mis bij het versturen van je gegevens. Controleer je verbinding en probeer het opnieuw.',
      footnote: 'Afmelden kan altijd.',
      errors: {
        naamRequired: 'Vul je naam in.',
        emailRequired: 'Vul je zakelijke e-mailadres in.',
        emailInvalid: 'Vul een geldig zakelijk e-mailadres in.',
        bedrijfRequired: 'Vul je bedrijfsnaam in.',
        websiteRequired: 'Vul je website in.',
        websiteInvalid: 'Vul een geldige website in.',
        platformRequired: 'Kies je type platform.',
        merchantsRequired: 'Maak een schatting.',
        consentRequired: 'Ga akkoord met het privacybeleid.',
        agreementRequired: 'Accepteer de PayLTR Partnerovereenkomst.',
      },
    },
    success: {
      heading: 'Bedankt!',
      body: 'We hebben je gegevens ontvangen. We nemen binnen één werkdag contact met je op om je pilotgesprek in te plannen.',
      bookingCta: 'Plan een partnergesprek',
      guideCta: 'Download de partnergids',
    },
    footer: {
      brand:
        'PayLTR | Embedded Financing & Financial Intelligence Infrastructure · KvK 98830309',
      contact: 'Contact',
      linkedin: 'LinkedIn',
      cookieSettings: 'Cookie-instellingen',
      privacy: 'Privacybeleid',
      cookiePolicy: 'Cookiebeleid',
      disclaimer:
        'PayLTR is geen kredietverstrekker. Financiering wordt verstrekt door een financieringspartner en is onderworpen aan geschiktheid, beoordeling, goedkeuring en de geldende voorwaarden. Partneropbrengsten vallen onder een afzonderlijke overeenkomst.',
    },
    cookie: {
      text: 'We gebruiken cookies om te meten hoe de pagina wordt gebruikt en om onze advertenties te verbeteren. Jij kiest.',
      accept: 'Alles accepteren',
      decline: 'Alles weigeren',
      privacy: 'Privacybeleid',
      cookiePolicy: 'Cookiebeleid',
    },
    translator: {
      openLabel: 'Live spraakvertaler',
      title: 'Live Gespreksvertaler',
      subtitle: 'Realtime spraak-naar-spraakvertaling voor internationale partnergesprekken.',
      targetLangLabel: 'Vertaal spraak naar',
      voiceLabel: 'Stemuitvoer',
      mirrorVoice: 'Stem van spreker spiegelen',
      startBtn: 'Start vertaling',
      stopBtn: 'Stop sessie',
      connecting: 'Verbinden...',
      listening: 'Luistert live',
      idle: 'Gereed',
      errorPrefix: 'Verbindingsfout: ',
      micDenied: 'Microfoontoegang is vereist voor live spraakvertaling.',
      inputHeading: 'Gehoord',
      outputHeading: 'Vertaald',
      emptyTranscript: 'Spreek in je microfoon voor directe spraak- en tekstvertaling.',
      closeAria: 'Sluit live vertaler',
    },
  },
};
