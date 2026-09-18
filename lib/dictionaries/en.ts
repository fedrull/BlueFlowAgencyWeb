import type { Dictionary } from "./types";

const updatedDate = "25 August 2026";

export const en: Dictionary = {
  meta: {
    home: {
      title: "BlueFlow Agency | Lead Generation for Local Businesses",
      description:
        "BlueFlow Agency helps local service businesses generate consistent, qualified leads through Google Ads, Meta Ads and high-converting landing pages.",
    },
    services: {
      title: "Google Ads & Meta Ads Management",
      description:
        "Google Ads management, Meta Ads, conversion-focused landing pages and full tracking — built to turn ad spend into leads and booked jobs.",
    },
    about: {
      title: "About",
      description:
        "BlueFlow Agency is a modern, focused agency built around a simple idea: marketing should generate measurable business results.",
    },
    contact: {
      title: "Contact",
      description:
        "Book a free strategy call with BlueFlow Agency and find out how Google Ads, Meta Ads and landing pages could generate more leads for your business.",
    },
    privacy: {
      title: "Privacy Policy",
      description: "How BlueFlow Agency collects, uses and protects the information you share with us.",
    },
    cookies: {
      title: "Cookie Policy",
      description: "What BlueFlow Agency currently uses cookies for — and what we don't.",
    },
    keywords: [
      "Google Ads management",
      "Meta Ads management",
      "lead generation agency",
      "local business marketing",
      "PPC management",
      "plumber marketing",
    ],
  },
  notFound: {
    title: "Page Not Found",
    heading: "Page not found",
    description: "The page you're looking for doesn't exist or may have moved.",
    cta: "Back to home",
  },
  nav: {
    home: "Home",
    services: "Services",
    about: "About",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeAria: "BlueFlow Agency – home",
    languageLabel: "Language",
  },
  footer: {
    blurb: "We help local service businesses turn ad spend into real leads and booked jobs.",
    navigate: "Navigate",
    servicesHeading: "Services",
    legalHeading: "Legal",
    growHeading: "Ready to grow?",
    growText: "Book a free review and see where your marketing could improve.",
    growCta: "Book a Free Review",
    rightsReserved: "All rights reserved.",
    tagline: "Google Ads & Meta Ads for local service businesses.",
    privacy: "Privacy Policy",
    cookies: "Cookie Policy",
  },
  cta: {
    strategyCall: "Book a Free Review",
    freeAudit: "Request a Free Audit",
  },
  home: {
    hero: {
      badge: "Google Ads & Meta Ads for local service businesses",
      titleLead: "Turn Your Ad Spend Into",
      titleHighlight: "More Leads & Booked Jobs",
      description:
        "BlueFlow helps local service businesses generate more enquiries through Google Ads, Meta Ads and landing pages — with tracking all the way from click to lead.",
      ctaSecondary: "See How It Works",
    },
    riskReducers: ["Free", "No commitment", "About 15 minutes"],
    dashboard: {
      heading: "Campaign Performance",
      period: "Last 8 weeks",
      stats: [
        { label: "Enquiries This Month", value: "128", trend: "+18%" },
        { label: "Calls Generated", value: "76", trend: "+9%" },
        { label: "Cost Per Lead", value: "$42", trend: "-12%" },
        { label: "Conversion Rate", value: "6.4%", trend: "+1.2pts" },
      ],
      footnote: "Example of how we measure results – the numbers are illustrative.",
    },
    trustBar: {
      items: [
        { title: "You Own Your Accounts", description: "Your ad accounts and your data are yours." },
        { title: "We Measure Real Enquiries", description: "The focus is on calls and leads — not just clicks and impressions." },
        { title: "Clear From The Start", description: "You should understand what we do and what your money goes toward." },
      ],
    },
    problem: {
      eyebrow: "The Problem",
      title: "Clicks Don't Pay the Bills. Customers Do.",
      paragraph1:
        "Many local service businesses spend money on advertising without a clear answer to the questions that actually matter.",
      listHeading: "Without clear tracking, most businesses don't know:",
      points: [
        "You pay for ads but don't know which ones actually bring in customers",
        "People visit the website but too few get in touch",
        "You don't know what each enquiry actually costs",
        "You get reports on clicks and impressions when what you really want to know is how many jobs the ads created",
      ],
      calloutText:
        "BlueFlow focuses the entire system around generating measurable enquiries and customers — not just clicks or impressions.",
    },
    howItWorks: {
      eyebrow: "How It Works",
      title: "What Happens When You Book a Review?",
      steps: [
        { title: "Free Review", description: "We look at how you get customers today and what you want to improve." },
        { title: "You Get a Clear Plan", description: "We show you what we think should improve, and why." },
        { title: "We Build and Launch", description: "Ads, landing pages and tracking get set up based on the plan." },
        { title: "We Measure and Improve", description: "We track what actually creates enquiries and optimize from there." },
      ],
    },
    servicesPreview: {
      eyebrow: "Services",
      title: "Everything You Need To Generate More Leads",
      description: "A focused system built around one goal: more relevant enquiries and booked jobs.",
      learnMore: "Learn more",
      exploreCta: "See all services",
      conversionPrompt: "Want to know what fits your business?",
      items: [
        {
          id: "google-ads",
          title: "Google Ads",
          tagline: "Get found the moment someone searches for your service.",
          bullets: ["Search campaigns", "Keyword research", "Location targeting", "Conversion tracking"],
        },
        {
          id: "meta-ads",
          title: "Meta Ads",
          tagline: "Reach potential customers and create demand in your area.",
          bullets: ["Audience targeting", "Lead ads", "Retargeting", "Creative testing"],
        },
        {
          id: "landing-pages",
          title: "Landing Pages",
          tagline: "Turn more visitors into calls and enquiries.",
          bullets: ["Conversion-focused layouts", "Mobile optimization", "Clear calls to action", "Lead forms"],
        },
        {
          id: "tracking",
          title: "Tracking & Analytics",
          tagline: "See which ads actually create leads.",
          bullets: ["Conversion tracking", "Call tracking", "Google Analytics", "Campaign reporting"],
        },
      ],
    },
    whyBlueFlow: {
      eyebrow: "Why BlueFlow",
      title: "Built Around Results, Not Vanity Metrics",
      items: [
        { title: "Leads Over Vanity Metrics", description: "We focus on calls and enquiries — not just clicks, reach and impressions." },
        { title: "You See What Your Money Creates", description: "Tracking makes it clear which campaigns actually generate leads." },
        { title: "One Connected System", description: "Ads, landing pages and tracking are built around the same goal." },
        { title: "Built for Local Service Businesses", description: "Strategy starts from local demand and how your customers actually search for help." },
      ],
    },
    funnel: {
      eyebrow: "The Funnel",
      title: "How Ad Spend Becomes Booked Jobs",
      steps: ["Google / Facebook Ads", "High-Converting Landing Page", "Call or Lead Form", "Qualified Lead", "Booked Job"],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common Questions",
      items: [
        { question: "What types of businesses do you work with?", answer: "We primarily help local service businesses, starting with industries such as plumbing and home services." },
        { question: "What does it cost to work with BlueFlow?", answer: "It depends on which services and ad budget fit your business. We go through this openly during the free review, before anything is decided." },
        { question: "Is there a minimum contract length?", answer: "We're upfront about what working together looks like during the review itself, so you know where you stand before you decide on anything." },
        { question: "How much ad budget do I need?", answer: "It depends on your market, location and goals. We evaluate this before recommending a budget." },
        { question: "Do I need a new website?", answer: "No. We often build standalone landing pages for campaigns, so your existing website can stay exactly as it is." },
        { question: "Can you help if I'm already running Google Ads?", answer: "Yes. We'll review what's already running, see what's working, and build from there — whether you use Google Ads, Meta Ads, or both." },
        { question: "Can you track phone calls and leads?", answer: "Yes. Conversion tracking is a core part of how campaigns are structured." },
        { question: "What happens during the free review?", answer: "We talk for about 15 minutes about how you get customers today, what you'd like to improve, and what your current marketing looks like. The call is free and there's no commitment." },
      ],
    },
    finalCta: {
      title: "Ready to See What BlueFlow Could Improve?",
      description: "Book a free review and we'll look at where you stand together.",
    },
    leadMagnet: {
      emailPlaceholder: "you@company.com",
      submit: "Send me the guide",
      submitting: "Sending guide…",
      microcopy: "Free PDF • sent straight to your inbox.",
      privacyNote: "Read our privacy policy.",
      errors: {
        invalidEmail: "Please enter a valid email address.",
        generic: "Something went wrong. Please try again.",
        rateLimited: "Too many attempts right now — please try again shortly.",
      },
      popup: {
        badge: "Free guide for local service businesses",
        title: "5 mistakes that could cost you new customers",
        description: "See what often goes wrong in online marketing – and what to do instead.",
        bullet1: "Concrete mistakes to look for in your own marketing",
        bullet2: "A short, practical PDF with no marketing fluff",
        emailLabel: "Your email address",
        closeAria: "Close the guide",
        mockupEyebrow: "Free guide",
        mockupTitle: "5 mistakes local tradespeople make",
        mockupSubtitle: "in their online marketing",
      },
      inline: {
        eyebrow: "Not ready to book yet?",
        title: "Get our free guide for local service businesses",
        subtitle: "5 mistakes local tradespeople make in their online marketing",
        description: "Get concrete examples of common mistakes — and what to do instead.",
      },
      thankYou: {
        title: "Your guide is on the way!",
        body: "We've sent the PDF guide to your inbox.",
        inboxTitle: "Check your inbox",
        inboxBody: "The email should arrive within a minute or two. If you can't find it, check your spam folder too.",
        eyebrow: "Next step",
        bookingTitle: "Want to see what could be improved in your business?",
        bookingBody:
          "Book a free review and we'll look at how you get customers today and where there may be opportunities to generate more qualified enquiries.",
      },
    },
  },
  services: {
    pageHeader: {
      eyebrow: "Services",
      title: "Everything You Need To Turn Ad Spend Into Booked Jobs",
      description: "Four connected services — campaigns, landing pages and tracking — built around one outcome: more qualified leads.",
    },
    google: {
      eyebrow: "Google Ads Management",
      title: "Reach customers exactly when they're searching for you",
      paragraphs: [
        "Someone searching “emergency plumber near me” has significantly stronger buying intent than someone randomly seeing an advertisement. They have a problem right now, and they're actively looking for someone to solve it.",
        "Google Ads lets us capture that demand at the exact moment it exists — putting your business in front of ready-to-buy customers through targeted search campaigns.",
      ],
      bullets: ["Keyword research", "Location targeting", "Ad copy that converts", "Conversion tracking"],
    },
    meta: {
      eyebrow: "Meta Ads",
      title: "Create demand on Facebook and Instagram",
      paragraphs: [
        "Not every customer is actively searching yet. Meta Ads let us reach people based on who they are, where they live and how they behave — building awareness and demand before a search ever happens.",
        "This makes Meta a different, complementary tool to Google Search: one captures existing demand, the other helps create it.",
      ],
      bullets: ["Audience targeting", "Lead ads", "Retargeting", "Creative testing"],
    },
    landing: {
      eyebrow: "Landing Pages",
      title: "Turn more of your paid traffic into leads",
      paragraphs: [
        "Sending paid traffic to a generic, unoptimized homepage wastes advertising spend. Visitors arrive with a specific intent — and a general page rarely answers it fast enough to convert.",
        "BlueFlow builds focused landing experiences around one service, one audience and one primary call to action, so more of the traffic you're already paying for turns into an actual enquiry.",
      ],
      bullets: ["Conversion-focused layouts", "Mobile optimization", "Clear calls to action", "Lead forms"],
    },
    tracking: {
      eyebrow: "Tracking & Analytics",
      title: "You can't improve what you can't measure",
      paragraphs: [
        "Every campaign we run is connected to clear tracking — so you know exactly which calls, forms and enquiries came from which channel, campaign or keyword.",
        "That visibility is what allows us to continuously lower cost per lead and increase results over time, instead of guessing.",
      ],
      bullets: ["Conversion tracking", "Call tracking", "Google Analytics", "Campaign reporting"],
    },
    visuals: {
      google: {
        heading: "Search intent comparison",
        queryHigh: "“Emergency plumber near me”",
        highIntent: "High intent",
        queryLow: "Someone randomly seeing an ad",
        lowIntent: "Lower intent",
        footnote: "Illustrative comparison — search campaigns are built to capture people already looking for your services.",
      },
      meta: {
        heading: "Two ways to reach customers",
        googleTitle: "Google Search",
        googleBody: "Captures demand that already exists.",
        metaTitle: "Meta Ads",
        metaBody: "Creates demand by reaching people before they search.",
        footnote: "The two channels work differently — and often work best together.",
      },
      landing: {
        caption: "Example landing page structure",
        cta: "Get a Free Quote",
        footnote: "One service. One audience. One primary call to action.",
      },
      tracking: {
        heading: "Example tracking dashboard",
        points: ["Calls", "Form submissions", "Cost per lead", "Conversion rate"],
        footnote: "You can't improve what you can't measure.",
      },
    },
    bottomCta: {
      title: "Ready to Generate More Leads?",
      description: "Let's look at your current marketing and identify the biggest opportunities for growth.",
    },
  },
  about: {
    pageHeader: {
      eyebrow: "About BlueFlow",
      title: "Simple Strategy. Clear Data. Better Leads.",
      description: "A modern, focused agency built around a simple idea: marketing should generate measurable business results.",
    },
    paragraphs: [
      "Many agencies focus heavily on impressions, clicks and reports. Those numbers can look good on a slide without ever translating into phone calls, enquiries or booked jobs — which are the only things that actually grow a business.",
      "BlueFlow is built the other way around. We start with the outcome you actually care about — more customers — and work backwards to the campaigns, landing pages and tracking that produce it. Every decision is made to connect advertising activity to real enquiries, not vanity metrics.",
      "We work closely and directly with the businesses we partner with — hands-on with strategy, campaign setup and reporting, so nothing gets lost between what's running and what you understand about it.",
    ],
    founder: {
      heading: "Built around a simple idea",
      paragraphs: [
        "Marketing should make it easier for a business to get customers — and it should be possible to understand where the results come from.",
        "BlueFlow combines advertising, landing pages and tracking into one simple lead-generation system.",
      ],
      photoLabel: "Founder photo — coming soon",
      caption: "— Founder, BlueFlow Agency",
    },
    values: {
      eyebrow: "What We Value",
      title: "How We Work",
      items: [
        { title: "Transparency", description: "You always know what's running and why." },
        { title: "Data-Driven Decisions", description: "Choices are based on performance, not opinion." },
        { title: "Long-Term Relationships", description: "We aim to grow alongside the businesses we work with." },
      ],
    },
    bottomCta: {
      title: "Ready to Generate More Leads?",
      description: "Let's look at your current marketing and identify the biggest opportunities for growth.",
    },
  },
  contact: {
    pageHeader: {
      eyebrow: "Contact",
      title: "Book a Free Review",
      description: "Tell us a little about your business and we'll get back to you to schedule the call. Free and no commitment — about 15 minutes.",
    },
    form: {
      name: "Name",
      company: "Company",
      email: "Email",
      phone: "Phone",
      website: "Website",
      budget: "Current monthly advertising budget (optional)",
      budgetPlaceholder: "Select a range",
      budgetOptions: [
        "Not currently advertising",
        "Under $1,000 / mo",
        "$1,000 – $3,000 / mo",
        "$3,000 – $10,000 / mo",
        "$10,000+ / mo",
      ],
      moreDetails: "More details (optional)",
      helpLabel: "What do you need help with?",
      serviceOptions: ["Google Ads", "Meta Ads", "Landing Pages", "Tracking", "Not Sure"],
      message: "Message",
      messagePlaceholder: "Tell us a bit about your business and what you're hoping to achieve.",
      submit: "Book My Free Review",
      submitting: "Sending…",
      successTitle: "Thanks! Your request has been received.",
      successBody: "We'll get back to you within 24 hours.",
      errors: {
        name: "Please enter your name.",
        email: "Please enter your email.",
        emailInvalid: "Please enter a valid email address.",
        message: "Tell us a little about what you need.",
        generic: "Something went wrong. Please try again, or email us directly.",
        rateLimited: "You're submitting a bit too quickly. Please wait a moment and try again.",
      },
    },
    info: {
      reassurance: "No pressure. We'll first understand your business and determine whether we can actually help.",
      steps: [
        { title: "We review what you share", description: "A quick look at your business, market and current marketing setup." },
        { title: "We hop on a short call", description: "We ask questions and look for the biggest opportunities for growth." },
        { title: "We tell you honestly", description: "Whether — and how — we can help, with no pressure either way." },
      ],
    },
  },
  legal: {
    privacy: {
      title: "Privacy Policy",
      updated: `Last updated: ${updatedDate}`,
      intro:
        "This Privacy Policy explains what information BlueFlow Agency (“BlueFlow”, “we”, “us”) collects through this website, why we collect it, and how it's handled. This page is a launch-ready draft and will be updated with full company registration details once BlueFlow is formally incorporated.",
      sections: [
        {
          heading: "Who we are",
          body: [
            "This website is operated by BlueFlow Agency. Company registration details, legal entity information and a registered address will be added here once finalized.",
          ],
        },
        {
          heading: "Information we collect",
          body: [
            "When you submit our contact form, we collect the information you provide: name, email address, phone number, company name, website, advertising budget range (if given), the service you're interested in, and your message.",
            "We do not collect payment information, and we do not require you to create an account to use this site.",
          ],
        },
        {
          heading: "How we use your information",
          body: [
            "We use the information you submit to respond to your enquiry, evaluate whether we're a good fit to work together, and schedule a strategy call if relevant.",
            "We do not sell your information, and we do not use it for advertising or marketing to third parties.",
          ],
        },
        {
          heading: "Third-party service providers",
          body: [
            "We use Resend to deliver contact form notifications by email, and Vercel to host this website. These providers may process your information (such as your IP address and the content of your submission) solely to deliver that functionality.",
            "We do not currently use analytics or advertising tracking tools. See our Cookie Policy for details.",
          ],
        },
        {
          heading: "Data retention",
          body: [
            "We keep contact form submissions for as long as reasonably necessary to respond to your enquiry and maintain basic business records, after which they are deleted.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            "You can ask us what information we hold about you, request a correction, or ask us to delete it, by emailing hello@blueflowagency.com.",
          ],
        },
        {
          heading: "Changes to this policy",
          body: [
            "We may update this policy as the business grows. Material changes will be reflected by updating the date at the top of this page.",
          ],
        },
        {
          heading: "Contact us",
          body: ["Questions about this policy can be sent to hello@blueflowagency.com."],
        },
      ],
    },
    cookies: {
      title: "Cookie Policy",
      updated: `Last updated: ${updatedDate}`,
      intro:
        "This page explains BlueFlow Agency's current use of cookies. We keep this simple and update it whenever that changes.",
      sections: [
        {
          heading: "Current cookie usage",
          body: [
            "This website does not currently use analytics, advertising or other non-essential tracking cookies. We don't run Google Analytics, Meta Pixel, or similar tools yet.",
          ],
        },
        {
          heading: "Strictly necessary data",
          body: [
            "The site itself does not set any cookies to function. Our hosting provider (Vercel) may process standard technical request data, such as IP addresses, for security and reliability purposes — this is normal for any website and isn't used to track you.",
          ],
        },
        {
          heading: "If you use an external booking link",
          body: [
            "If a strategy call button on this site links you to an external scheduling tool, that provider's own cookie and privacy policy applies once you're on their site.",
          ],
        },
        {
          heading: "Future changes",
          body: [
            "If we add analytics or advertising tools in the future, this policy will be updated first, and a consent banner will be shown before any non-essential cookies are set, where required by law.",
          ],
        },
        {
          heading: "Managing cookies",
          body: [
            "You can control or delete cookies through your browser settings at any time. Since this site doesn't currently set non-essential cookies, there's nothing to opt out of yet.",
          ],
        },
        {
          heading: "Contact us",
          body: ["Questions about this policy can be sent to hello@blueflowagency.com."],
        },
      ],
    },
  },
};
