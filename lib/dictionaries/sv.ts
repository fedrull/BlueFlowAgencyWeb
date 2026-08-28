import type { Dictionary } from "./types";

const updatedDate = "25 augusti 2026";

export const sv: Dictionary = {
  meta: {
    home: {
      title: "BlueFlow Agency | Fler leads för lokala företag",
      description:
        "BlueFlow Agency hjälper lokala tjänsteföretag att få in jämna, kvalificerade leads genom Google Ads, Meta Ads och landningssidor som konverterar.",
    },
    services: {
      title: "Google Ads-byrå & Meta Ads",
      description:
        "Google Ads-hantering, Meta Ads, konverteringsfokuserade landningssidor och fullständig spårning — allt byggt för att omvandla annonsbudget till leads och bokade jobb.",
    },
    about: {
      title: "Om oss",
      description:
        "BlueFlow Agency är en modern, fokuserad byrå byggd kring en enkel idé: marknadsföring ska ge mätbara affärsresultat.",
    },
    contact: {
      title: "Kontakt",
      description:
        "Boka ett kostnadsfritt strategisamtal med BlueFlow Agency och ta reda på hur Google Ads, Meta Ads och landningssidor kan ge ditt företag fler leads.",
    },
    privacy: {
      title: "Integritetspolicy",
      description: "Så samlar, använder och skyddar BlueFlow Agency informationen du delar med oss.",
    },
    cookies: {
      title: "Cookiepolicy",
      description: "Så använder BlueFlow Agency cookies idag — och vad vi inte använder.",
    },
    keywords: [
      "Google Ads-byrå",
      "Facebook Ads",
      "Meta Ads",
      "leadgenerering",
      "digital marknadsföring för lokala företag",
      "marknadsföring för rörmokare",
      "marknadsföring för elektriker",
      "marknadsföring för hantverkare",
    ],
  },
  notFound: {
    title: "Sidan hittades inte",
    heading: "Sidan hittades inte",
    description: "Sidan du letar efter finns inte eller kan ha flyttats.",
    cta: "Till startsidan",
  },
  nav: {
    home: "Hem",
    services: "Tjänster",
    about: "Om oss",
    contact: "Kontakt",
    openMenu: "Öppna menyn",
    closeMenu: "Stäng menyn",
    homeAria: "BlueFlow Agency – till startsidan",
    languageLabel: "Språk",
  },
  footer: {
    blurb: "Vi hjälper lokala tjänsteföretag att omvandla annonsbudget till riktiga leads och bokade jobb.",
    navigate: "Navigera",
    servicesHeading: "Tjänster",
    legalHeading: "Juridiskt",
    growHeading: "Redo att växa?",
    growText: "Boka ett kostnadsfritt strategisamtal och se var din marknadsföring kan bli bättre.",
    growCta: "Boka samtal",
    rightsReserved: "Alla rättigheter förbehållna.",
    tagline: "Google Ads & Meta Ads för lokala tjänsteföretag.",
    privacy: "Integritetspolicy",
    cookies: "Cookiepolicy",
  },
  cta: {
    strategyCall: "Boka samtal",
    freeAudit: "Få en kostnadsfri genomgång",
  },
  home: {
    hero: {
      badge: "Google Ads & Meta Ads för lokala tjänsteföretag",
      titleLead: "Få fler kvalificerade",
      titleHighlight: "leads och bokade jobb",
      description:
        "BlueFlow hjälper lokala företag att få fler kunder genom Google Ads, Meta Ads och landningssidor som är byggda för att konvertera.",
      ctaSecondary: "Se hur det fungerar",
    },
    dashboard: {
      heading: "Kampanjresultat",
      period: "Senaste 8 veckorna",
      stats: [
        { label: "Leads denna månad", value: "128", trend: "+18%" },
        { label: "Kostnad per lead", value: "420 kr", trend: "-12%" },
        { label: "Genererade samtal", value: "76", trend: "+9%" },
        { label: "Konverteringsgrad", value: "6,4%", trend: "+1,2 p" },
      ],
      footnote: "Exempel-dashboard i illustrativt syfte — inte faktiska kundresultat.",
    },
    trustBar: {
      items: [
        { title: "Fler kvalificerade leads", description: "Nå personer som faktiskt behöver din tjänst." },
        { title: "Tydlig spårning", description: "Se vad som genererar samtal och förfrågningar." },
        { title: "Löpande optimering", description: "Vi förbättrar kampanjer utifrån verkliga resultat." },
      ],
    },
    problem: {
      eyebrow: "Problemet",
      title: "Klick betalar inte räkningarna. Kunder gör det.",
      paragraph1:
        "Många lokala tjänsteföretag — rörmokare, elektriker, hantverkare och liknande — lägger pengar på annonsering utan ett tydligt svar på de frågor som faktiskt spelar roll.",
      listHeading: "Utan tydlig spårning vet de flesta företag inte:",
      points: [
        "Vilka kampanjer som faktiskt ger leads",
        "Vad varje lead kostar",
        "Vilka sökord eller målgrupper som fungerar",
        "Om landningssidan omvandlar besökare till kunder",
      ],
      calloutText:
        "Hela BlueFlows upplägg är byggt kring att skapa mätbara förfrågningar och kunder — inte bara klick eller visningar.",
    },
    howItWorks: {
      eyebrow: "Så går det till",
      title: "En tydlig väg från annonsbudget till bokade jobb",
      steps: [
        { title: "Vi förstår ditt företag", description: "Vi lär oss hur du får kunder idag, vilka tjänster du vill växa och vilka områden du arbetar i." },
        { title: "Vi bygger kampanjen", description: "Vi skapar annonser och målgrupper utifrån faktisk köpintention." },
        { title: "Vi konverterar trafiken", description: "Besökaren skickas till en enkel sida med ett tydligt nästa steg." },
        { title: "Vi mäter och förbättrar", description: "Vi följer samtal, formulär och kostnad per lead och optimerar utifrån resultat." },
      ],
    },
    servicesPreview: {
      eyebrow: "Tjänster",
      title: "Allt du behöver för fler leads",
      description: "Ett fokuserat utbud av tjänster byggt kring ett resultat: fler kvalificerade leads och bokade jobb.",
      learnMore: "Läs mer",
      exploreCta: "Utforska våra tjänster",
      items: [
        {
          id: "google-ads",
          title: "Google Ads",
          tagline: "Nå kunder precis när de söker efter det du erbjuder.",
          bullets: ["Sökkampanjer", "Sökordsanalys", "Platsstyrning", "Konverteringsspårning"],
        },
        {
          id: "meta-ads",
          title: "Meta Ads",
          tagline: "Skapa efterfrågan och nå fler potentiella kunder via Facebook och Instagram.",
          bullets: ["Målgruppsstyrning", "Leadannonser", "Retargeting", "Kreativ testning"],
        },
        {
          id: "landing-pages",
          title: "Landningssidor",
          tagline: "Få ut mer av trafiken du redan betalar för.",
          bullets: ["Konverteringsfokuserad design", "Mobiloptimering", "Tydlig uppmaning till handling", "Leadformulär"],
        },
        {
          id: "tracking",
          title: "Spårning & analys",
          tagline: "Se svart på vitt vad marknadsföringen faktiskt ger.",
          bullets: ["Konverteringsspårning", "Samtalsspårning", "Google Analytics", "Kampanjrapportering"],
        },
      ],
    },
    whyBlueFlow: {
      eyebrow: "Varför BlueFlow",
      title: "Byggt kring resultat, inte fina siffror på ytan",
      items: [
        { title: "Fokus på riktiga leads", description: "Vi bryr oss om samtal, förfrågningar och bokade jobb — inte bara klick." },
        { title: "Tydlig mätning", description: "Du ska förstå vad annonseringen faktiskt genererar." },
        { title: "Praktiskt arbetssätt", description: "Vi fokuserar på det som faktiskt kan förbättra resultatet." },
        { title: "Byggt för lokala företag", description: "Strategin utgår från lokal efterfrågan och faktisk köpintention." },
      ],
    },
    funnel: {
      eyebrow: "Flödet",
      title: "Så blir annonsbudget till bokade jobb",
      steps: ["Google Ads / Meta Ads", "Landningssida", "Samtal eller formulär", "Kvalificerad lead", "Bokat jobb"],
    },
    faq: {
      eyebrow: "Vanliga frågor",
      title: "Vanliga frågor",
      items: [
        { question: "Vilka typer av företag jobbar ni med?", answer: "Vi hjälper i första hand lokala tjänsteföretag — rörmokare, elektriker, hantverkare och liknande branscher." },
        { question: "Måste jag redan köra annonser?", answer: "Nej. Vi hjälper dig oavsett om du börjar från noll eller redan har igångsatta kampanjer." },
        { question: "Hur mycket bör jag lägga på annonsering?", answer: "Det beror på din marknad, ditt område och dina mål — något vi går igenom innan vi föreslår en budget." },
        { question: "Kan ni spåra telefonsamtal och leads?", answer: "Ja. Konverteringsspårning är en central del av hur vi bygger kampanjerna." },
        { question: "Jobbar ni med både Google Ads och Facebook Ads?", answer: "Ja. Vilken plattform som passar bäst beror på företaget och hur ni vanligtvis får nya kunder." },
      ],
    },
    finalCta: {
      title: "Redo att få in fler leads?",
      description: "Låt oss gå igenom din nuvarande marknadsföring och hitta de största möjligheterna till tillväxt.",
    },
  },
  services: {
    pageHeader: {
      eyebrow: "Tjänster",
      title: "Allt du behöver för att gå från annonsbudget till bokade jobb",
      description: "Fyra tjänster som hänger ihop — kampanjer, landningssidor och spårning — byggda kring ett resultat: fler kvalificerade leads.",
    },
    google: {
      eyebrow: "Google Ads-hantering",
      title: "Nå kunder precis när de söker efter dig",
      paragraphs: [
        "Den som söker på ”akut rörmokare nära mig” har en betydligt starkare köpavsikt än den som råkar se en annons i flödet. Problemet finns här och nu, och personen letar aktivt efter någon som kan lösa det.",
        "Med Google Ads fångar vi den efterfrågan exakt när den uppstår — och ser till att ditt företag syns för köpredo kunder genom riktade sökkampanjer.",
      ],
      bullets: ["Sökordsanalys", "Platsstyrning", "Annonstexter som konverterar", "Konverteringsspårning"],
    },
    meta: {
      eyebrow: "Meta Ads",
      title: "Skapa efterfrågan på Facebook och Instagram",
      paragraphs: [
        "Alla kunder söker inte aktivt än. Med Meta Ads når vi personer utifrån vilka de är, var de bor och hur de beter sig online — och bygger upp medvetenhet och intresse innan de ens börjat söka.",
        "Det gör Meta till ett komplement till Google Sök snarare än en konkurrent: den ena fångar en efterfrågan som redan finns, den andra hjälper till att skapa den.",
      ],
      bullets: ["Målgruppsstyrning", "Leadannonser", "Retargeting", "Kreativ testning"],
    },
    landing: {
      eyebrow: "Landningssidor",
      title: "Få ut mer av trafiken du redan betalar för",
      paragraphs: [
        "Att skicka betald trafik till en allmän, ooptimerad startsida är ett slöseri med annonsbudget. Besökaren kommer med en specifik fråga i huvudet — och en generell sida svarar sällan tillräckligt snabbt för att det ska bli en förfrågan.",
        "BlueFlow bygger fokuserade landningssidor kring en tjänst, en målgrupp och en tydlig uppmaning till handling, så att mer av trafiken du redan betalar för faktiskt blir till en förfrågan.",
      ],
      bullets: ["Konverteringsfokuserad design", "Mobiloptimering", "Tydlig uppmaning till handling", "Leadformulär"],
    },
    tracking: {
      eyebrow: "Spårning & analys",
      title: "Du kan inte förbättra det du inte mäter",
      paragraphs: [
        "Alla kampanjer vi driver kopplas till tydlig spårning — så att du vet exakt vilka samtal, formulär och förfrågningar som kom från vilken kanal, kampanj eller vilket sökord.",
        "Den insynen är det som gör att vi kontinuerligt kan sänka kostnaden per lead och förbättra resultatet över tid, i stället för att gissa oss fram.",
      ],
      bullets: ["Konverteringsspårning", "Samtalsspårning", "Google Analytics", "Kampanjrapportering"],
    },
    visuals: {
      google: {
        heading: "Jämförelse av sökavsikt",
        queryHigh: "”Akut rörmokare nära mig”",
        highIntent: "Hög köpavsikt",
        queryLow: "Någon som råkar se en annons",
        lowIntent: "Lägre köpavsikt",
        footnote: "Illustrativ jämförelse — sökkampanjer är byggda för att fånga upp personer som redan letar efter dina tjänster.",
      },
      meta: {
        heading: "Två sätt att nå kunder",
        googleTitle: "Google Sök",
        googleBody: "Fångar en efterfrågan som redan finns.",
        metaTitle: "Meta Ads",
        metaBody: "Skapar efterfrågan genom att nå personer innan de börjat söka.",
        footnote: "Kanalerna fungerar olika — och kompletterar ofta varandra bra.",
      },
      landing: {
        caption: "Exempel på struktur för en landningssida",
        cta: "Få en kostnadsfri offert",
        footnote: "En tjänst. En målgrupp. En tydlig uppmaning till handling.",
      },
      tracking: {
        heading: "Exempel på spårnings-dashboard",
        points: ["Samtal", "Formulärinskick", "Kostnad per lead", "Konverteringsgrad"],
        footnote: "Du kan inte förbättra det du inte mäter.",
      },
    },
    bottomCta: {
      title: "Redo att få in fler leads?",
      description: "Låt oss gå igenom din nuvarande marknadsföring och hitta de största möjligheterna till tillväxt.",
    },
  },
  about: {
    pageHeader: {
      eyebrow: "Om BlueFlow",
      title: "Enkel strategi. Tydlig data. Bättre leads.",
      description: "En modern, fokuserad byrå byggd kring en enkel idé: marknadsföring ska ge mätbara affärsresultat.",
    },
    paragraphs: [
      "Många byråer lägger stort fokus på visningar, klick och rapporter. Siffrorna kan se fina ut i en presentation utan att någonsin bli till telefonsamtal, förfrågningar eller bokade jobb — det enda som faktiskt får ett företag att växa.",
      "BlueFlow är byggt åt andra hållet. Vi utgår från resultatet du faktiskt bryr dig om — fler kunder — och jobbar bakåt till de kampanjer, landningssidor och den spårning som skapar det. Varje beslut ska koppla annonseringen till riktiga förfrågningar, inte fina siffror på ytan.",
      "Vi jobbar nära och direkt med de företag vi samarbetar med — praktiskt involverade i strategi, kampanjuppsättning och rapportering, så att inget faller mellan stolarna mellan det som körs och det du faktiskt förstår om det.",
    ],
    founder: {
      heading: "Byggt kring en enkel idé",
      paragraphs: [
        "Marknadsföring ska göra det enklare för ett företag att få kunder — och det ska gå att förstå varifrån resultaten kommer.",
        "BlueFlow slår ihop annonsering, landningssidor och spårning till ett enkelt system för leadgenerering.",
      ],
      photoLabel: "Grundarens bild kommer snart",
      caption: "— Grundare, BlueFlow Agency",
    },
    values: {
      eyebrow: "Det vi värdesätter",
      title: "Hur vi jobbar",
      items: [
        { title: "Transparens", description: "Du vet alltid vad som är igång och varför." },
        { title: "Datadrivna beslut", description: "Val grundas på resultat, inte tyckande." },
        { title: "Långsiktiga relationer", description: "Vi vill växa tillsammans med de företag vi jobbar med." },
      ],
    },
    bottomCta: {
      title: "Redo att få in fler leads?",
      description: "Låt oss gå igenom din nuvarande marknadsföring och hitta de största möjligheterna till tillväxt.",
    },
  },
  contact: {
    pageHeader: {
      eyebrow: "Kontakt",
      title: "Nu pratar vi om att växa ditt företag",
      description: "Berätta om ditt företag så återkommer vi för att boka in ett kostnadsfritt strategisamtal.",
    },
    form: {
      name: "Namn",
      company: "Företag",
      email: "E-post",
      phone: "Telefon",
      website: "Webbplats",
      budget: "Nuvarande månadsbudget för annonsering (valfritt)",
      budgetPlaceholder: "Välj ett intervall",
      budgetOptions: [
        "Annonserar inte just nu",
        "Under 10 000 kr/mån",
        "10 000–30 000 kr/mån",
        "30 000–100 000 kr/mån",
        "Över 100 000 kr/mån",
      ],
      helpLabel: "Vad behöver du hjälp med?",
      serviceOptions: ["Google Ads", "Meta Ads", "Landningssidor", "Spårning", "Vet inte än"],
      message: "Meddelande",
      messagePlaceholder: "Berätta lite om ditt företag och vad ni vill uppnå.",
      submit: "Begär mitt kostnadsfria strategisamtal",
      submitting: "Skickar…",
      successTitle: "Tack! Din förfrågan har tagits emot.",
      successBody: "Vi återkommer inom 24 timmar.",
      errors: {
        name: "Ange ditt namn.",
        email: "Ange din e-postadress.",
        emailInvalid: "Ange en giltig e-postadress.",
        message: "Berätta lite kort om vad du behöver hjälp med.",
        generic: "Något gick fel. Försök igen, eller maila oss direkt.",
        rateLimited: "Du skickar in lite för snabbt. Vänta en liten stund och försök igen.",
      },
    },
    info: {
      reassurance: "Ingen press. Vi börjar med att förstå ditt företag och ser om vi faktiskt kan hjälpa dig.",
      steps: [
        { title: "Vi läser igenom det du delar", description: "En snabb koll på ditt företag, din marknad och hur ni marknadsför er idag." },
        { title: "Vi bokar ett kort samtal", description: "Vi ställer frågor och letar efter de bästa möjligheterna till tillväxt." },
        { title: "Vi är ärliga med dig", description: "Om — och hur — vi kan hjälpa till. Inget säljtryck åt något håll." },
      ],
    },
  },
  legal: {
    privacy: {
      title: "Integritetspolicy",
      updated: `Senast uppdaterad: ${updatedDate}`,
      intro:
        "Den här integritetspolicyn förklarar vilken information BlueFlow Agency (”BlueFlow”, ”vi”, ”oss”) samlar in via den här webbplatsen, varför vi samlar in den, och hur den hanteras. Sidan är ett lanseringsklart utkast och kompletteras med fullständiga uppgifter om bolaget så snart BlueFlow är formellt registrerat.",
      sections: [
        {
          heading: "Vilka vi är",
          body: [
            "Den här webbplatsen drivs av BlueFlow Agency. Uppgifter om bolagsform, organisationsnummer och registrerad adress läggs till här när de är fastställda.",
          ],
        },
        {
          heading: "Information vi samlar in",
          body: [
            "När du fyller i vårt kontaktformulär samlar vi in det du skriver: namn, e-postadress, telefonnummer, företagsnamn, webbplats, ungefärlig annonsbudget (om du anger den), vilken tjänst du är intresserad av samt ditt meddelande.",
            "Vi tar inte emot betalningsuppgifter, och du behöver inte skapa något konto för att använda webbplatsen.",
          ],
        },
        {
          heading: "Hur vi använder informationen",
          body: [
            "Informationen används för att svara på din förfrågan, bedöma om vi passar bra ihop och boka in ett strategisamtal om det är aktuellt.",
            "Vi säljer aldrig informationen vidare och använder den inte för att marknadsföra till dig via tredje part.",
          ],
        },
        {
          heading: "Tredjepartstjänster",
          body: [
            "Vi använder Resend för att skicka mejlnotiser från kontaktformuläret, och Vercel för att driftsätta webbplatsen. Dessa leverantörer kan behandla information (till exempel din IP-adress och innehållet i ditt formulär) enbart för att leverera den funktionen.",
            "Vi använder för närvarande inga analys- eller annonsverktyg. Se vår cookiepolicy för detaljer.",
          ],
        },
        {
          heading: "Hur länge vi sparar informationen",
          body: [
            "Vi sparar inskickade formulär så länge det rimligen behövs för att svara på förfrågan och för grundläggande bokföring, och raderar dem därefter.",
          ],
        },
        {
          heading: "Dina rättigheter",
          body: [
            "Du kan när som helst be oss om ett utdrag av vilken information vi har om dig, be oss rätta den, eller be oss radera den — maila hello@blueflowagency.com.",
          ],
        },
        {
          heading: "Ändringar av policyn",
          body: [
            "Vi kan komma att uppdatera den här policyn i takt med att verksamheten växer. Väsentliga ändringar visas genom att datumet högst upp på sidan uppdateras.",
          ],
        },
        {
          heading: "Kontakta oss",
          body: ["Frågor om den här policyn kan skickas till hello@blueflowagency.com."],
        },
      ],
    },
    cookies: {
      title: "Cookiepolicy",
      updated: `Senast uppdaterad: ${updatedDate}`,
      intro:
        "Den här sidan förklarar hur BlueFlow Agency använder cookies idag. Vi håller den enkel och uppdaterar den så fort något förändras.",
      sections: [
        {
          heading: "Nuvarande användning av cookies",
          body: [
            "Webbplatsen använder för närvarande inga analys-, annons- eller andra icke-nödvändiga spårningscookies. Vi kör varken Google Analytics, Meta Pixel eller liknande verktyg ännu.",
          ],
        },
        {
          heading: "Strikt nödvändig data",
          body: [
            "Webbplatsen sätter inga egna cookies för att fungera. Vår driftleverantör (Vercel) kan behandla vanlig teknisk data, som IP-adresser, av säkerhets- och driftskäl — det är standard för alla webbplatser och används inte för att spåra dig.",
          ],
        },
        {
          heading: "Om du klickar dig vidare till en bokningslänk",
          body: [
            "Om en knapp för strategisamtal länkar dig vidare till ett externt bokningsverktyg gäller den leverantörens egen cookie- och integritetspolicy så fort du är på deras sajt.",
          ],
        },
        {
          heading: "Framtida ändringar",
          body: [
            "Om vi längre fram lägger till analys- eller annonsverktyg uppdaterar vi den här policyn först, och visar en samtyckesbanner innan några icke-nödvändiga cookies sätts, där lagen kräver det.",
          ],
        },
        {
          heading: "Hantera cookies",
          body: [
            "Du kan alltid kontrollera eller radera cookies via din webbläsares inställningar. Eftersom webbplatsen idag inte sätter några icke-nödvändiga cookies finns det inget att välja bort ännu.",
          ],
        },
        {
          heading: "Kontakta oss",
          body: ["Frågor om den här policyn kan skickas till hello@blueflowagency.com."],
        },
      ],
    },
  },
};
