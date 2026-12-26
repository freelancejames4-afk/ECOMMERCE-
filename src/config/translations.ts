export type Lang = 'en' | 'nl';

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
    gap: string;
    solution: string;
    revenue: string;
    howItWorks: string;
    cta: string;
  };
  hero: {
    pill: string;
    headlineLead: string;
    headlineAccent: string;
    subhead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustLine: string;
    illustrative: string;
  };
  dashboard: {
    title: string;
    merchantName: string;
    periodLabel: string;
    cashSignalLabel: string;
    cashSignalValue: string;
    cashSignalMeta: string;
    pauseLabel: string;
    pauseValue: string;
    pauseMeta: string;
    offerLabel: string;
    offerAmount: string;
    offerTerm: string;
    decisionBadge: string;
    revenueLabel: string;
    revenueValue: string;
  };
  band: {
    problemTitle: string;
    problemItems: [string, string, string];
    offerTitle: string;
    offerItems: [string, string, string];
  };
  proof: {
    stat: string;
  };
  gap: {
    eyebrow: string;
    heading: string;
    intro: string;
    cards: [string, string, string, string];
    limitationsTitle: string;
    limitationsBody: string;
  };
  solution: {
    eyebrow: string;
    heading: string;
    intro: string;
    cards: [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
    ];
  };
  revenue: {
    eyebrow: string;
    heading: string;
    intro: string;
    cards: [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
    ];
    closing: string;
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
    metaTitle: 'PayLTR partner offer: embedded financing for e-commerce platforms',
    metaDescription:
      'As commerce expands, so does the need for working capital. Offer your merchants embedded financing inside your platform, and earn a new revenue line without becoming a lender.',
    ogTitle: 'PayLTR partner offer: embedded financing for e-commerce platforms',
    ogDescription:
      'As commerce expands, so does the need for working capital. Offer your merchants embedded financing inside your platform, and earn a new revenue line without becoming a lender.',
    brandAriaLabel: 'PayLTR home',
    navAriaLabel: 'Page navigation',
    langSwitchAriaLabel: 'Language switch',
    dashboardAlt: 'PayLTR dashboard: a cash-flow signal and a 120-day payment pause',
    cookieDialogAriaLabel: 'Cookie preferences',
    nav: {
      gap: 'Financing gap',
      solution: 'Solution',
      revenue: 'Revenue',
      howItWorks: 'How it works',
      cta: 'Plan a pilot call',
    },
    hero: {
      pill: 'For e-commerce platforms',
      headlineLead: 'Your merchants are growing.',
      headlineAccent: 'Is their financing keeping up?',
      subhead:
        'As commerce expands, so does the need for working capital. Offer your merchants embedded financing inside your platform, and earn a new revenue line without becoming a lender.',
      ctaPrimary: 'Plan a pilot call',
      ctaSecondary: 'Get the partner guide',
      trustLine: 'Built for Dutch SMEs · Up to EUR 500k · Typical decision in 24 hours',
      illustrative: 'Illustrative',
    },
    dashboard: {
      title: 'Dashboard',
      merchantName: 'Merchant Overview · B.V.',
      periodLabel: 'Working Capital Forecast',
      cashSignalLabel: 'Cash-flow signal',
      cashSignalValue: 'Peak inventory cycle ahead',
      cashSignalMeta: 'Supplier invoices precede expected sales revenue',
      pauseLabel: 'First repayment deferral',
      pauseValue: 'Up to 120 days',
      pauseMeta: 'Followed by 12 or 24 month terms for eligible SMEs',
      offerLabel: 'Embedded working capital offer',
      offerAmount: 'Up to EUR 500,000',
      offerTerm: 'AI-powered credit assessment',
      decisionBadge: 'Typical decision: 24h',
      revenueLabel: 'Partner revenue share',
      revenueValue: 'Up to 20%',
    },
    band: {
      problemTitle: 'The problem',
      problemItems: [
        'More sales do not always mean more available cash',
        'Inventory, suppliers and advertising need capital before revenue arrives',
        'Cash advances can reduce the cash left to reinvest',
      ],
      offerTitle: 'The offer',
      offerItems: [
        'Working capital for inventory, suppliers, marketing and expansion',
        'For eligible businesses: up to 120 days before the first repayment, then 12 or 24 months',
        'Earn up to 20% revenue share, without becoming a lender',
      ],
    },
    proof: {
      stat: '25.3% of Dutch invoices were paid late in 2025 (Altares)',
    },
    gap: {
      eyebrow: '02 · The financing gap',
      heading: 'Growth creates a financing gap',
      intro:
        'More sales do not always mean more available cash. As merchants grow, they need capital to:',
      cards: [
        'Purchase inventory before peak sales periods',
        'Pay suppliers and manage operational costs',
        'Invest in advertising and customer acquisition',
        'Expand into new markets and sales channels',
      ],
      limitationsTitle: 'Existing financing models have limitations',
      limitationsBody:
        'Traditional financing can involve lengthy processes and extensive documentation. Merchant Cash Advances offer faster access to capital, but revenue-linked repayments can reduce the cash available for operations and reinvestment. Merchants need financing options that consider their broader financial position, not just sales volume.',
    },
    solution: {
      eyebrow: '03 · The solution',
      heading: 'Give merchants more ways to finance growth',
      intro:
        'Embedded financing can help bridge the gap between commercial growth and available working capital.',
      cards: [
        {
          title: 'Working capital:',
          body: 'financing options to support inventory, suppliers, marketing and expansion.',
        },
        {
          title: 'Flexible repayment structures:',
          body: 'eligible businesses may receive up to 120 days before their first repayment, with repayment terms of 12 or 24 months depending on the product.',
        },
        {
          title: 'AI-powered credit assessment:',
          body: 'data-driven assessment based on relevant financial information.',
        },
        {
          title: 'Financial intelligence:',
          body: 'financial insights that help merchants understand their financial position beyond sales figures alone.',
        },
      ],
    },
    revenue: {
      eyebrow: '04 · Commercial value',
      heading: 'Turn merchant relationships into new revenue opportunities',
      intro:
        'Instead of relying exclusively on subscriptions, transaction fees or software revenue, platforms can participate in the value generated through financial services.',
      cards: [
        {
          title: 'Additional income:',
          body: 'earn an agreed share of qualifying financing revenue.',
        },
        {
          title: 'Higher merchant value:',
          body: 'support merchants beyond their core commerce activities.',
        },
        {
          title: 'Stronger retention:',
          body: 'build a broader and more relevant platform proposition.',
        },
        {
          title: 'New differentiation:',
          body: 'extend commerce capabilities into financial services.',
        },
      ],
      closing:
        'The commercial model can scale with merchant adoption and successful financing activity.',
    },
    steps: {
      eyebrow: '05 · How it works',
      heading: 'Live in three steps.',
      items: [
        {
          title: 'Integrate once.',
          body: 'Embedded widget or API.',
        },
        {
          title: 'Offer in context.',
          body: 'Merchants see offers based on their own platform data.',
        },
        {
          title: 'Earn on every funded loan.',
          body: 'Paid within 15 days after PayLTR receives the funds.',
        },
      ],
    },
    cta: {
      eyebrow: '06 · Get started',
      heading: 'Extend your platform beyond commerce',
      body: 'Your platform already supports how merchants operate and grow. The next opportunity is to support how they finance that growth. PayLTR provides the embedded financial infrastructure behind that opportunity, without requiring your platform to become a lender or build its own lending operation.',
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
    metaTitle: 'PayLTR partneraanbod: embedded financiering voor e-commerceplatforms',
    metaDescription:
      'Met meer handel groeit ook de behoefte aan werkkapitaal. Bied je merchants financiering aan binnen je eigen platform en verdien een nieuwe inkomstenstroom, zonder zelf kredietverstrekker te worden.',
    ogTitle: 'PayLTR partneraanbod: embedded financiering voor e-commerceplatforms',
    ogDescription:
      'Met meer handel groeit ook de behoefte aan werkkapitaal. Bied je merchants financiering aan binnen je eigen platform en verdien een nieuwe inkomstenstroom, zonder zelf kredietverstrekker te worden.',
    brandAriaLabel: 'PayLTR startpagina',
    navAriaLabel: 'Paginanavigatie',
    langSwitchAriaLabel: 'Taalkeuze',
    dashboardAlt: 'PayLTR dashboard: een cashflowsignaal en 120 dagen betaaluitstel',
    cookieDialogAriaLabel: 'Cookievoorkeuren',
    nav: {
      gap: 'Financieringskloof',
      solution: 'Oplossing',
      revenue: 'Verdienkansen',
      howItWorks: 'Zo werkt het',
      cta: 'Plan een pilotgesprek',
    },
    hero: {
      pill: 'Voor e-commerceplatforms',
      headlineLead: 'Je merchants groeien.',
      headlineAccent: 'Groeit hun financiering mee?',
      subhead:
        'Met meer handel groeit ook de behoefte aan werkkapitaal. Bied je merchants financiering aan binnen je eigen platform en verdien een nieuwe inkomstenstroom, zonder zelf kredietverstrekker te worden.',
      ctaPrimary: 'Plan een pilotgesprek',
      ctaSecondary: 'Download de partnergids',
      trustLine: 'Gebouwd voor het Nederlandse mkb · Tot EUR 500k · Meestal binnen 24 uur een besluit',
      illustrative: 'Ter illustratie',
    },
    dashboard: {
      title: 'Dashboard',
      merchantName: 'Merchant Overzicht · B.V.',
      periodLabel: 'Werkkapitaalprognose',
      cashSignalLabel: 'Cashflowsignaal',
      cashSignalValue: 'Inkooppiek op komst',
      cashSignalMeta: 'Leveranciersfacturen komen vóór de verwachte omzet',
      pauseLabel: 'Uitstel eerste aflossing',
      pauseValue: 'Tot 120 dagen',
      pauseMeta: 'Daarna 12 of 24 maanden voor kwalificerende bedrijven',
      offerLabel: 'Embedded werkkapitaalaanbod',
      offerAmount: 'Tot EUR 500.000',
      offerTerm: 'AI-ondersteunde kredietbeoordeling',
      decisionBadge: 'Meestal binnen 24 uur',
      revenueLabel: 'Partner revenue share',
      revenueValue: 'Tot 20%',
    },
    band: {
      problemTitle: 'Het probleem',
      problemItems: [
        'Meer omzet betekent niet altijd meer beschikbaar geld',
        'Voorraad, leveranciers en advertenties vragen kapitaal voordat de omzet binnenkomt',
        'Een cash advance kan het geld verminderen dat overblijft om te herinvesteren',
      ],
      offerTitle: 'Het aanbod',
      offerItems: [
        'Werkkapitaal voor voorraad, leveranciers, marketing en uitbreiding',
        'Voor kwalificerende bedrijven: tot 120 dagen uitstel vóór de eerste aflossing, daarna 12 of 24 maanden',
        'Verdien tot 20% revenue share, zonder zelf kredietverstrekker te worden',
      ],
    },
    proof: {
      stat: '25,3% van de Nederlandse facturen werd in 2025 te laat betaald (Altares)',
    },
    gap: {
      eyebrow: '02 · De financieringskloof',
      heading: 'Groei creëert een financieringskloof',
      intro:
        'Meer omzet betekent niet altijd meer beschikbaar geld. Naarmate merchants groeien, hebben ze kapitaal nodig om:',
      cards: [
        'Voorraad in te kopen vóór drukke verkoopperiodes',
        'Leveranciers te betalen en operationele kosten te beheren',
        'Te investeren in advertenties en klantacquisitie',
        'Uit te breiden naar nieuwe markten en verkoopkanalen',
      ],
      limitationsTitle: 'Bestaande financieringsvormen hebben beperkingen',
      limitationsBody:
        'Traditionele financiering kan lange processen en veel documentatie vragen. Merchant cash advances geven sneller toegang tot kapitaal, maar aflossing die aan de omzet gekoppeld is, kan het geld verminderen dat beschikbaar is voor de bedrijfsvoering en voor herinvestering. Merchants hebben financiering nodig die kijkt naar hun bredere financiële positie, niet alleen naar omzet.',
    },
    solution: {
      eyebrow: '03 · De oplossing',
      heading: 'Geef merchants meer manieren om groei te financieren',
      intro:
        'Embedded financiering kan de kloof dichten tussen commerciële groei en beschikbaar werkkapitaal.',
      cards: [
        {
          title: 'Werkkapitaal:',
          body: 'financieringsopties voor voorraad, leveranciers, marketing en uitbreiding.',
        },
        {
          title: 'Flexibele aflossing:',
          body: 'kwalificerende bedrijven kunnen tot 120 dagen uitstel krijgen vóór de eerste aflossing, met een looptijd van 12 of 24 maanden, afhankelijk van het product.',
        },
        {
          title: 'AI-ondersteunde kredietbeoordeling:',
          body: 'databeoordeling op basis van relevante financiële informatie.',
        },
        {
          title: 'Financiële inzichten:',
          body: 'inzichten die merchants helpen hun financiële positie te begrijpen, verder dan alleen omzetcijfers.',
        },
      ],
    },
    revenue: {
      eyebrow: '04 · Commerciële waarde',
      heading: 'Maak van merchantrelaties nieuwe verdienkansen',
      intro:
        'In plaats van alleen te leunen op abonnementen, transactiekosten of software-omzet, kunnen platforms meedelen in de waarde die financiële diensten opleveren.',
      cards: [
        {
          title: 'Extra inkomsten:',
          body: 'verdien een afgesproken deel van de omzet uit kwalificerende financiering.',
        },
        {
          title: 'Meer waarde voor merchants:',
          body: 'ondersteun merchants verder dan hun kernactiviteiten in e-commerce.',
        },
        {
          title: 'Sterkere binding:',
          body: 'bouw een bredere en relevantere platformpropositie.',
        },
        {
          title: 'Nieuwe onderscheidendheid:',
          body: 'breid je commerce-mogelijkheden uit naar financiële diensten.',
        },
      ],
      closing:
        'Het commerciële model kan meegroeien met het gebruik door merchants en met succesvolle financieringen.',
    },
    steps: {
      eyebrow: '05 · Zo werkt het',
      heading: 'In drie stappen live.',
      items: [
        {
          title: 'Eén keer integreren.',
          body: 'Embedded widget of API.',
        },
        {
          title: 'Bied aan in de juiste context.',
          body: 'Merchants zien aanbiedingen op basis van hun eigen platformdata.',
        },
        {
          title: 'Verdien aan elke gefinancierde lening.',
          body: 'Uitbetaald binnen 15 dagen nadat PayLTR de gelden heeft ontvangen.',
        },
      ],
    },
    cta: {
      eyebrow: '06 · Aan de slag',
      heading: 'Breid je platform uit voorbij commerce',
      body: 'Je platform ondersteunt al hoe merchants werken en groeien. De volgende kans is hen te ondersteunen bij het financieren van die groei. PayLTR levert de embedded financiële infrastructuur daarachter, zonder dat je platform kredietverstrekker hoeft te worden of een eigen kredietorganisatie moet opbouwen.',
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
