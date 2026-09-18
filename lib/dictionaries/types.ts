export interface MetaEntry {
  title: string;
  description: string;
}

export interface StatItem {
  label: string;
  value: string;
  trend: string;
}

export interface TitledItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceSummary {
  id: "google-ads" | "meta-ads" | "landing-pages" | "tracking";
  title: string;
  tagline: string;
  bullets: string[];
}

export interface ServiceDetailEntry {
  eyebrow: string;
  title: string;
  paragraphs: [string, string];
  bullets: string[];
}

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface Dictionary {
  meta: {
    home: MetaEntry;
    services: MetaEntry;
    about: MetaEntry;
    contact: MetaEntry;
    privacy: MetaEntry;
    cookies: MetaEntry;
    keywords: string[];
  };
  notFound: {
    title: string;
    heading: string;
    description: string;
    cta: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    homeAria: string;
    languageLabel: string;
  };
  footer: {
    blurb: string;
    navigate: string;
    servicesHeading: string;
    legalHeading: string;
    growHeading: string;
    growText: string;
    growCta: string;
    rightsReserved: string;
    tagline: string;
    privacy: string;
    cookies: string;
  };
  cta: {
    strategyCall: string;
    freeAudit: string;
  };
  home: {
    hero: {
      badge: string;
      titleLead: string;
      titleHighlight: string;
      description: string;
      ctaSecondary: string;
    };
    riskReducers: [string, string, string];
    dashboard: {
      heading: string;
      period: string;
      stats: [StatItem, StatItem, StatItem, StatItem];
      footnote: string;
    };
    trustBar: { items: [TitledItem, TitledItem, TitledItem] };
    problem: {
      eyebrow: string;
      title: string;
      paragraph1: string;
      listHeading: string;
      points: [string, string, string, string];
      calloutText: string;
    };
    howItWorks: {
      eyebrow: string;
      title: string;
      steps: [TitledItem, TitledItem, TitledItem, TitledItem];
    };
    servicesPreview: {
      eyebrow: string;
      title: string;
      description: string;
      learnMore: string;
      exploreCta: string;
      conversionPrompt: string;
      items: [ServiceSummary, ServiceSummary, ServiceSummary, ServiceSummary];
    };
    whyBlueFlow: {
      eyebrow: string;
      title: string;
      items: [TitledItem, TitledItem, TitledItem, TitledItem];
    };
    funnel: {
      eyebrow: string;
      title: string;
      steps: [string, string, string, string, string];
    };
    faq: {
      eyebrow: string;
      title: string;
      items: FaqItem[];
    };
    finalCta: {
      title: string;
      description: string;
    };
    leadMagnet: {
      emailPlaceholder: string;
      submit: string;
      submitting: string;
      microcopy: string;
      privacyNote: string;
      errors: {
        invalidEmail: string;
        generic: string;
        rateLimited: string;
      };
      popup: {
        badge: string;
        title: string;
        description: string;
        bullet1: string;
        bullet2: string;
        emailLabel: string;
        closeAria: string;
        mockupEyebrow: string;
        mockupTitle: string;
        mockupSubtitle: string;
      };
      inline: {
        eyebrow: string;
        title: string;
        subtitle: string;
        description: string;
      };
      thankYou: {
        title: string;
        body: string;
        inboxTitle: string;
        inboxBody: string;
        eyebrow: string;
        bookingTitle: string;
        bookingBody: string;
      };
    };
  };
  services: {
    pageHeader: { eyebrow: string; title: string; description: string };
    google: ServiceDetailEntry;
    meta: ServiceDetailEntry;
    landing: ServiceDetailEntry;
    tracking: ServiceDetailEntry;
    visuals: {
      google: {
        heading: string;
        queryHigh: string;
        highIntent: string;
        queryLow: string;
        lowIntent: string;
        footnote: string;
      };
      meta: {
        heading: string;
        googleTitle: string;
        googleBody: string;
        metaTitle: string;
        metaBody: string;
        footnote: string;
      };
      landing: {
        caption: string;
        cta: string;
        footnote: string;
      };
      tracking: {
        heading: string;
        points: [string, string, string, string];
        footnote: string;
      };
    };
    bottomCta: { title: string; description: string };
  };
  about: {
    pageHeader: { eyebrow: string; title: string; description: string };
    paragraphs: [string, string, string];
    founder: {
      heading: string;
      paragraphs: [string, string];
      photoLabel: string;
      caption: string;
    };
    values: {
      eyebrow: string;
      title: string;
      items: [TitledItem, TitledItem, TitledItem];
    };
    bottomCta: { title: string; description: string };
  };
  contact: {
    pageHeader: { eyebrow: string; title: string; description: string };
    form: {
      name: string;
      company: string;
      email: string;
      phone: string;
      website: string;
      budget: string;
      budgetPlaceholder: string;
      budgetOptions: [string, string, string, string, string];
      moreDetails: string;
      helpLabel: string;
      serviceOptions: [string, string, string, string, string];
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      errors: {
        name: string;
        email: string;
        emailInvalid: string;
        message: string;
        generic: string;
        rateLimited: string;
      };
    };
    info: {
      reassurance: string;
      steps: [TitledItem, TitledItem, TitledItem];
    };
  };
  legal: {
    privacy: {
      title: string;
      updated: string;
      intro: string;
      sections: LegalSection[];
    };
    cookies: {
      title: string;
      updated: string;
      intro: string;
      sections: LegalSection[];
    };
  };
}
