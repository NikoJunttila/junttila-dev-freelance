export type Lang = 'fi' | 'en' | 'sv';

export const LANGS: Lang[] = ['fi', 'en', 'sv'];

export const OG_LOCALE: Record<Lang, string> = { fi: 'fi_FI', en: 'en_US', sv: 'sv_FI' };

export type ServiceExample = { label: string; url: string };

export type Service = {
  tag: string;
  title: string;
  sub: string;
  price: string;
  from: string;
  body: string;
  bullets: string[];
  examples?: ServiceExample[];
};

export type HourlyItem = { icon: string; t: string; d: string };

export type Hourly = {
  tag: string;
  title: string;
  sub: string;
  price: string;
  lead: string;
  items: HourlyItem[];
};

export type HostingOption = { title: string; price: string; body: string; featured?: boolean };

export type Process = { n: string; t: string; d: string };

export type Testimonial = {
  q: string;
  who: string;
  sub: string;
  portfolioId?: PortfolioItem['id'];
};

export type BlogPost = { slug: string; tag: string; t: string; d: string; date: string };

export type TextSection = { h: string; p: string[] };

export type SectionKey =
  | 'services'
  | 'work'
  | 'about'
  | 'process'
  | 'testimonials'
  | 'reading'
  | 'contact';

export type AiCopy = {
  kicker: string;
  title: string;
  sub: string;
  disclaimer: string;
  intro: string;
  placeholder: string;
  send: string;
  sending: string;
  thinking: string;
  ctaContact: string;
  errorRateLimit: string;
  errorGeneric: string;
  clearChat: string;
  examples: string[];
};

export type Copy = {
  nav: Record<'services' | 'work' | 'about' | 'process' | 'blog' | 'contact' | 'ai', string>;
  sectionKickers: Record<SectionKey, string>;
  hero: {
    kicker: string;
    title1: string;
    title2: string;
    title3: string;
    body: string;
    cta1: string;
    cta2: string;
    meta: string[];
    stickers: [string, string, string];
  };
  servicesH: string;
  servicesSub: string;
  servicesExampleLabel: string;
  services: Service[];
  vatNote: string;
  hourly: Hourly;
  hostingTitle: string;
  hostingBody: string;
  hostingPlans: HostingOption[];
  hostingDiy: string;
  siteCheck: { kicker: string; title: string; body: string; cta: string; prefill: string };
  workH: string;
  aboutH: string;
  aboutBody1: string;
  aboutBody2: string;
  aboutBody3: string;
  aboutStats: [string, string][];
  processH: string;
  processSub: string;
  process: Process[];
  testimonialsH: string;
  testimonials: Testimonial[];
  blogH: string;
  blogSub: string;
  blog: BlogPost[];
  contactH: string;
  contactBody: string;
  contactCta: string;
  contactPhoneLabel: string;
  contactForm: {
    name: string;
    email: string;
    message: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    required: string;
    invalidEmail: string;
    privacyNote: string;
  };
  footer: string;
  footerLinks: { privacy: string; local: string };
  ui: { visitSite: string; viewSite: string; prevWork: string; nextWork: string; backHome: string };
  blogBack: string;
  blogPlaceholder: string;
  ai: AiCopy;
  seo: { title: string; description: string };
  privacy: { seoTitle: string; title: string; updated: string; sections: TextSection[] };
  local: {
    seoTitle: string;
    seoDescription: string;
    kicker: string;
    h1: string;
    lead: string;
    sections: TextSection[];
    pricesH: string;
    cta: string;
    ctaSecondary: string;
  };
};

const UPDATED = '11.10.2026';

export const COPY: Record<Lang, Copy> = {
  fi: {
    nav: {
      services: 'Palvelut',
      work: 'Työt',
      about: 'Minä',
      process: 'Prosessi',
      blog: 'Blogi',
      contact: 'Ota yhteyttä',
      ai: 'AI-arvio'
    },
    sectionKickers: {
      services: 'palvelut',
      work: 'työt',
      about: 'minä',
      process: 'prosessi',
      testimonials: 'palautteet',
      reading: 'luettavaa',
      contact: 'yhteystiedot'
    },
    hero: {
      kicker: 'Freelance-kehittäjä · Kokkola / etänä',
      title1: 'Nettisivut',
      title2: 'jotka palvelevat sinua.',
      title3: '',
      body: 'Olen Niko, 6v+ kokemusta web-kehityksestä. Rakennan nettisivut, verkkokaupat ja integraatiot pienyrityksille Kokkolassa ja etänä koko Suomeen. Selkeällä hinnalla ja selkokielellä, ja pidän sivusi kunnossa julkaisun jälkeenkin.',
      cta1: 'Pyydä tarjous',
      cta2: 'Katso työt',
      meta: ['6+ v. kokemusta', 'Suomeksi, på svenska & in English', 'Ylläpito alk. 29€/kk'],
      stickers: ['hei!', 'hej!', 'FI · SV']
    },
    servicesH: 'Mitä voin tehdä sinulle',
    servicesSub:
      'Selkeät aloitushinnat, kiinteä tarjous ennen aloitusta. Ei piilolaskuja: kerron heti, mitä saat ja mistä maksat.',
    servicesExampleLabel: 'Esimerkki',
    services: [
      {
        tag: '01',
        title: 'Esittelysivu',
        sub: 'Yhden sivun yrityssivu',
        price: '690€',
        from: 'alkaen',
        body: 'Nopea, mobiiliystävällinen ja Googlessa löytyvä sivu, joka kertoo mitä teet ja saa asiakkaan ottamaan yhteyttä. Sopii pienyrittäjälle, taiteilijalle tai yhdistykselle.',
        bullets: ['Mobiili & nopea', 'Google-näkyvyys', 'Yhteydenottolomake'],
        examples: [{ label: 'esanverhoilu.fi', url: 'https://www.esanverhoilu.fi/' }]
      },
      {
        tag: '02',
        title: 'Yrityssivusto',
        sub: 'WordPress, päivität itse',
        price: '1 290€',
        from: 'alkaen',
        body: 'Monisivuinen sivusto, johon lisäät itse uutiset, kuvat ja tarjoukset. Saat kirjalliset ohjeet ja yhteisen opastuksen. Kaksikielinen (FI/SV) versio lisähintaan.',
        bullets: ['Käytön opastus', 'Helppo päivittää', 'Kaksikielisyys'],
        examples: [
          { label: 'hyvinvointikeskusluxus.com', url: 'https://www.hyvinvointikeskusluxus.com/' }
        ]
      },
      {
        tag: '03',
        title: 'Verkkokauppa',
        sub: 'Myynti auki 24/7',
        price: '2 490€',
        from: 'alkaen',
        body: 'Kaksi vaihtoehtoa: WooCommerce, jota voit itse muokata helposti, tai räätälöity kauppa Vendure-pohjalla, joka on nopeampi ja taipuu tarpeisiisi paremmin.',
        bullets: ['Maksunvälitys', 'Toimituslogiikka', 'Varaston hallinta'],
        examples: [
          { label: 'woo.junttila.dev (WooCommerce)', url: 'https://woo.junttila.dev/' },
          { label: 'store.junttila.dev (räätälöity / Vendure)', url: 'https://store.junttila.dev/' }
        ]
      },
      {
        tag: '04',
        title: 'Vaativampi sivusto',
        sub: 'Räätälöity ratkaisu',
        price: 'Sovitaan',
        from: '',
        body: 'Kun haluat enemmän kuin valmiit raamit. Esimerkiksi varausjärjestelmä, asiakasportaali, oma sovellus tai integraatiot laskutukseen ja muihin järjestelmiin. Jutellaan ensin tarpeesi läpi.',
        bullets: ['Räätälöinti', 'Integraatiot', 'Pidempi projekti']
      }
    ],
    vatNote:
      'Hinnat ovat lopullisia hintoja: toimintani on arvonlisäverotonta (vähäinen liiketoiminta), joten hintoihin ei lisätä ALV:tä.',
    hourly: {
      tag: '05',
      title: 'Tuntityö',
      sub: 'Kaikkeen muuhun',
      price: '75€/h',
      lead: 'Laskutan vain todelliset tunnit. Ylläpitoasiakkaille 65€/h. Sopii erityisesti:',
      items: [
        { icon: '🐛', t: 'Korjaukset & muutokset', d: 'Jokin rikki tai vanhentunut sivulla? Korjataan.' },
        {
          icon: '🔗',
          t: 'Integraatiot & automaatiot',
          d: 'Ajanvaraus, laskutus, lomakkeet ja Excelit toimimaan yhdessä.'
        },
        {
          icon: '🤖',
          t: 'Tekoäly yrityksen käyttöön',
          d: 'ChatGPT, Claude ja muut työkalut arkeen, selkokielellä.'
        },
        {
          icon: '🔎',
          t: 'Nopeus & hakukonenäkyvyys',
          d: 'Hidas sivu tai ei löydy Googlesta? Selvitetään ja korjataan.'
        },
        { icon: '📊', t: 'Raportit & data', d: 'Myynti- ja kävijätiedot selkeään muotoon.' },
        {
          icon: '🧭',
          t: 'Konsultointi',
          d: 'Toinen mielipide tarjouksiin ja tekniikkavalintoihin.'
        }
      ]
    },
    hostingTitle: 'Ylläpito & hosting',
    hostingBody:
      'Sivu tarvitsee kodin ja huolenpitoa. Valitse sopiva taso, hoidan loput. Ei sitoutumista, irtisanottavissa kuukauden varoitusajalla.',
    hostingPlans: [
      {
        title: 'Perus',
        price: '29€/kk',
        body: 'Hosting, SSL-sertifikaatti, päivitykset ja päivittäiset varmuuskopiot.'
      },
      {
        title: 'Plus',
        price: '59€/kk',
        body: 'Kaikki Perus-tason asiat + 1 h pieniä muutoksia kuukaudessa ja käytettävyysvalvonta: tiedän jos sivu kaatuu ennen kuin sinä.',
        featured: true
      },
      {
        title: 'Kauppa',
        price: '99€/kk',
        body: 'Verkkokaupoille: Plus-taso + maksunvälityksen ja lisäosien seuranta sekä 2 h muutoksia kuukaudessa.'
      }
    ],
    hostingDiy:
      'Haluatko hoitaa itse? Pystytän sivun omalle palvelimellesi kertamaksua vastaan (alk. 150€).',
    siteCheck: {
      kicker: 'ilmainen',
      title: 'Ilmainen sivuston pikatarkistus',
      body: 'Onko nykyinen sivusi hidas, rikki mobiilissa tai näkymätön Googlessa? Lähetä osoite, niin saat lyhyen raportin ja parannusehdotukset 2 arkipäivässä. Ei sitoumuksia.',
      cta: 'Tilaa tarkistus',
      prefill: 'Hei! Haluaisin ilmaisen pikatarkistuksen sivustolleni: '
    },
    workH: 'Tehtyjä projekteja',
    aboutH: 'Tervehdys, olen Niko',
    aboutBody1:
      'Olen tehnyt web-kehitystä yli kuusi vuotta monenlaisissa projekteissa. Yksi asia on toistunut: projektit kasvavat monimutkaisemmiksi kuin niiden tarvitsisi, ja yksinkertaiset asiat selitetään vaikealla tavalla, joskus hinnan oikeuttamiseksi, joskus saadakseen homman kuulostamaan vaikeammalta kuin se on.',
    aboutBody2:
      'Halusin tehdä sen toisin. Siksi teen tätä freelancena suoraan ihmisille ja pienille yrityksille: selkeä hinta, selkokielinen puhe, koodi joka toimii.',
    aboutBody3: 'Töiden ulkopuolella tykkään treenata salilla, käydä vaeltamassa ja uida.',
    aboutStats: [
      ['6+', 'vuotta kokemusta'],
      ['15+', 'tuotannossa olevaa sivua'],
      ['100%', 'selkokielellä']
    ],
    processH: 'Miten työskennellään',
    processSub: 'Yksinkertaista. Ei tuntien kokouksia, ei jargonia.',
    process: [
      {
        n: '01',
        t: 'Suunnittelu',
        d: 'Soitto, tekstari tai sähköposti. 15 min, ilmaista. Selvitetään mitä oikeasti tarvitset.'
      },
      {
        n: '02',
        t: 'Tarjous',
        d: 'Kirjallinen tarjous, kiinteä hinta tai tunteja. Tiedät mistä maksat ennen aloitusta.'
      },
      {
        n: '03',
        t: 'Rakentaminen',
        d: 'Näet sivuston toimivan version jo varhain. Sinä kommentoit, minä viilaan matkan varrella. Ei yllätyksiä lopussa.'
      },
      {
        n: '04',
        t: 'Julkaisu & ylläpito',
        d: 'Sivu menee nettiin ja käymme yhdessä läpi miten päivität sitä. Ylläpitopaketilla pidän sen kunnossa jatkossakin.'
      }
    ],
    testimonialsH: 'Mitä asiakkaat sanovat',
    testimonials: [
      {
        q: 'Niko teki meille sivut, jotka oikeasti näkyvät ja toimivat. Yhteistyö oli mutkatonta.',
        who: 'Susanna H.',
        sub: 'Hyvinvointikeskus Luxus',
        portfolioId: 'luxus'
      },
      {
        q: 'Ymmärsi mitä haluan, vaikka en itse osannut sanoa sitä koodikielellä. Selkeä hinta, ei yllätyksiä.',
        who: 'Esa J.',
        sub: 'Esan Verhoilu',
        portfolioId: 'esan'
      },
      {
        q: 'Sain portfoliosivun jonka päivittäminen on yhtä helppoa kuin tekstiviestin lähettäminen.',
        who: 'SAJ',
        sub: 'SAJ Art Commissions',
        portfolioId: 'saj'
      }
    ],
    blogH: 'Ajatuksia ja oppaita',
    blogSub: 'Lyhyitä juttuja siitä, miten tehdä parempaa nettiä, pienelläkin budjetilla.',
    blog: [
      {
        slug: 'online-store-under-500',
        tag: 'Ohje',
        t: 'Verkkokauppa pienellä budjetilla, mistä aloittaa?',
        d: '5 min luku',
        date: 'Huhti 2026'
      },
      {
        slug: 'ai-tools-for-small-business',
        tag: 'Oppi',
        t: 'AI-työkalut pienelle yrittäjälle, mistä aloittaa',
        d: '8 min luku',
        date: 'Maalis 2026'
      },
      {
        slug: 'wordpress-still-a-pick',
        tag: 'Mielipide',
        t: 'Miksi WordPress voi yhä olla paras valintasi',
        d: '6 min luku',
        date: 'Helmi 2026'
      }
    ],
    contactH: 'Otetaan yhteyttä',
    contactBody: 'Yksinkertaisin tapa: laita viestiä. Vastaan yleensä samana päivänä.',
    contactCta: 'Lähetä sähköposti',
    contactPhoneLabel: 'Tai soita',
    contactForm: {
      name: 'Nimi',
      email: 'Sähköposti',
      message: 'Viesti',
      submit: 'Lähetä viesti',
      submitting: 'Lähetetään…',
      success: 'Kiitos viestistäsi! Vastaan pian.',
      error: 'Hups, viestin lähetys epäonnistui. Yritä uudestaan tai laita sähköpostia suoraan.',
      required: 'Pakollinen kenttä',
      invalidEmail: 'Tarkista sähköpostiosoite',
      privacyNote: 'Käytän tietojasi vain viestiisi vastaamiseen.'
    },
    footer: '© 2026 Niko Junttila · Kokkola, Suomi',
    footerLinks: { privacy: 'Tietosuojaseloste', local: 'Nettisivut Kokkola' },
    ui: {
      visitSite: 'Vieraile sivulla',
      viewSite: 'Katso sivu',
      prevWork: 'Edellinen työ',
      nextWork: 'Seuraava työ',
      backHome: '← Etusivulle'
    },
    blogBack: '← Takaisin etusivulle',
    blogPlaceholder: 'Tulossa pian. Tämä juttu on vielä työn alla. Palaa myöhemmin uudestaan.',
    ai: {
      kicker: 'AI-demo',
      title: 'Pyydä tekoälyltä karkea arvio',
      sub: 'Kerro lyhyesti projektistasi ja saat arvion sopivasta palvelutasosta. Vastaukset suoratoistuvat reaaliajassa. Sama AI-integraatiotekniikka, jollaisia Niko rakentaa myös asiakkailleen.',
      disclaimer:
        'Huom: nämä ovat AI:n karkeita arvioita. Vahvista lopullinen hinta ja aikataulu aina Nikolta. Älä kirjoita keskusteluun henkilötietoja.',
      intro:
        'Hei! Olen Nikon AI-assistentti. Kuvaile projektisi muutamalla lauseella. Mitä tarvitset, kenelle se on, ja onko mielessä jotain erityistä. Arvioin minkä palvelutason se vastaa.',
      placeholder:
        'Esim. "Haluan yhden sivun esittelysivun pienelle leipomolle, jossa on yhteydenottolomake…"',
      send: 'Lähetä',
      sending: 'Lähetetään…',
      thinking: 'Miettii…',
      ctaContact: 'Hyvältä kuulostaa? Ota yhteyttä Nikoon →',
      errorRateLimit: 'Hidasta hieman! Yritä uudestaan minuutin kuluttua.',
      errorGeneric: 'Jokin meni pieleen. Yritä uudestaan tai ota suoraan yhteyttä.',
      clearChat: 'Tyhjennä keskustelu',
      examples: [
        'Tarvitsen verkkokaupan käsintehdyille koruille',
        'Yritykseni sivut ovat vanhat ja hitaat, mitä uusiminen maksaisi?',
        'Haluan ajanvarauksen ja sivut sekä suomeksi että ruotsiksi'
      ]
    },
    seo: {
      title: 'Nettisivut Kokkola | junttila.dev, freelance-kehittäjä',
      description:
        'Nettisivut, verkkokaupat ja ylläpito pienyrityksille Kokkolassa ja etänä. Niko Junttila, 6+ vuotta web-kehitystä. Kiinteät hinnat, suomeksi ja ruotsiksi.'
    },
    privacy: {
      seoTitle: 'Tietosuojaseloste · junttila.dev',
      title: 'Tietosuojaseloste',
      updated: `Päivitetty ${UPDATED}`,
      sections: [
        {
          h: 'Rekisterinpitäjä',
          p: [
            'Niko Junttila, Kokkola. Yhteydenotot tietosuoja-asioissa: niko@junttila.dev.'
          ]
        },
        {
          h: 'Mitä tietoja kerään',
          p: [
            'Yhteydenottolomakkeella: nimi, sähköpostiosoite ja viestin sisältö.',
            'AI-arvio-sivulla: kirjoittamasi viestit. Niitä ei tallenneta palvelimelleni.',
            'En käytä seurantaevästeitä tai mainosseurantaa. Sivusto tallentaa ainoastaan kielivalintasi evästeeseen (PARAGLIDE_LOCALE).'
          ]
        },
        {
          h: 'Käyttötarkoitus ja peruste',
          p: [
            'Tietoja käytetään vain yhteydenottoosi vastaamiseen, tarjouksen laatimiseen ja mahdolliseen asiakassuhteen hoitoon. Käsittelyn perusteena on oikeutettu etu ja sopimuksen valmistelu.'
          ]
        },
        {
          h: 'Vastaanottajat ja siirrot',
          p: [
            'Lomakeviestit välitetään sähköpostiini Resend-palvelun (Resend Inc., Yhdysvallat) kautta. Siirto perustuu EU:n vakiosopimuslausekkeisiin.',
            'AI-arvion viestit lähetetään vastauksen tuottamista varten Moonshot AI:n kielimallipalveluun, joka toimii EU:n ulkopuolella. Älä siksi kirjoita keskusteluun henkilötietoja.',
            'En myy tai luovuta tietoja markkinointiin.'
          ]
        },
        {
          h: 'Säilytysaika',
          p: [
            'Säilytän yhteydenotot niin kauan kuin se on tarpeen asian hoitamiseksi, kuitenkin enintään 3 vuotta viimeisestä yhteydenpidosta, ellei kirjanpitolaki edellytä pidempää säilytystä.'
          ]
        },
        {
          h: 'Oikeutesi',
          p: [
            'Voit pyytää pääsyä tietoihisi, niiden korjaamista tai poistamista sekä vastustaa käsittelyä lähettämällä viestin osoitteeseen niko@junttila.dev.',
            'Voit tehdä valituksen tietosuojavaltuutetun toimistolle (tietosuoja.fi).'
          ]
        }
      ]
    },
    local: {
      seoTitle: 'Nettisivut Kokkola: yrityssivut ja verkkokaupat | junttila.dev',
      seoDescription:
        'Nettisivut kokkolalaiselle yritykselle kiinteällä hinnalla. Esittelysivu alk. 690€, yrityssivusto alk. 1 290€, ylläpito alk. 29€/kk. Paikallinen tekijä, suomeksi ja ruotsiksi.',
      kicker: 'Kokkola · Keski-Pohjanmaa',
      h1: 'Nettisivut kokkolalaiselle yritykselle',
      lead: 'Olen Niko Junttila, kokkolalainen web-kehittäjä. Teen pienyrityksille nopeat, Googlessa löytyvät nettisivut ja verkkokaupat kiinteällä hinnalla ja hoidan ylläpidon puolestasi. Tavataan vaikka kahvin merkeissä.',
      sections: [
        {
          h: 'Miksi paikallinen tekijä?',
          p: [
            'Saat tekijän, jonka tavoitat puhelimella ja jonka voit tavata kasvotusten. Tunnen alueen asiakkaat ja tiedän, että Kokkolassa sivujen kannattaa usein toimia sekä suomeksi että ruotsiksi.',
            'Ei kalliita toimistokuluja eikä ALV-lisää: maksat suoraan tehdystä työstä.'
          ]
        },
        {
          h: 'Kenelle?',
          p: [
            'Käsityöläisille, kauneus- ja hyvinvointialan yrittäjille, ravintoloille, rakennus- ja huoltoalan yrityksille, yhdistyksille ja kaikille, joiden nykyinen sivu on hidas, vanhentunut tai puuttuu kokonaan.'
          ]
        },
        {
          h: 'Mitä saat',
          p: [
            'Mobiilissa toimivan, nopean sivun, Google-yritysprofiilin kytkennän, yhteydenottolomakkeen ja selkeät ohjeet. Halutessasi kaksikielisen (FI/SV) sivuston, ajanvarauksen tai verkkokaupan.'
          ]
        }
      ],
      pricesH: 'Hinnat',
      cta: 'Pyydä ilmainen tarjous',
      ctaSecondary: 'Ilmainen sivuston pikatarkistus'
    }
  },

  en: {
    nav: {
      services: 'Services',
      work: 'Work',
      about: 'About',
      process: 'Process',
      blog: 'Blog',
      contact: 'Contact',
      ai: 'AI estimate'
    },
    sectionKickers: {
      services: 'services',
      work: 'work',
      about: 'about',
      process: 'process',
      testimonials: 'testimonials',
      reading: 'reading',
      contact: 'contact'
    },
    hero: {
      kicker: 'Freelance developer · Kokkola / remote',
      title1: 'Websites',
      title2: 'built for you.',
      title3: '',
      body: "I'm Niko. Six-plus years of web development. I build websites, online stores and integrations for small businesses in Kokkola and remotely across Finland. Honest prices, plain language, and I keep your site in shape after launch.",
      cta1: 'Get a quote',
      cta2: 'See my work',
      meta: ['6+ years building', 'Finnish, Swedish & English', 'Care plans from 29€/mo'],
      stickers: ['hi!', 'hej!', 'FI · SV']
    },
    servicesH: 'What I can build for you',
    servicesSub:
      'Clear starting prices and a fixed quote before we start. No hidden fees: I tell you up-front what you get and what you pay.',
    servicesExampleLabel: 'Example',
    services: [
      {
        tag: '01',
        title: 'Landing page',
        sub: 'One-page business site',
        price: '690€',
        from: 'from',
        body: 'A fast, mobile-friendly page that shows up on Google, says what you do and gets people to contact you. Perfect for a sole trader, an artist or an association.',
        bullets: ['Mobile & fast', 'Google visibility', 'Contact form'],
        examples: [{ label: 'esanverhoilu.fi', url: 'https://www.esanverhoilu.fi/' }]
      },
      {
        tag: '02',
        title: 'Business website',
        sub: 'WordPress, you update it',
        price: '1 290€',
        from: 'from',
        body: 'A multi-page site where you post news, photos and offers yourself. Written guide and a walkthrough included. Bilingual (FI/SV) version available as an add-on.',
        bullets: ['Live training', 'Easy to update', 'Bilingual'],
        examples: [
          { label: 'hyvinvointikeskusluxus.com', url: 'https://www.hyvinvointikeskusluxus.com/' }
        ]
      },
      {
        tag: '03',
        title: 'Online store',
        sub: 'Selling 24/7',
        price: '2 490€',
        from: 'from',
        body: 'Two options: WooCommerce, which you can easily customize yourself, or a custom store backed by Vendure, which is faster and more tailored to your needs.',
        bullets: ['Payments', 'Shipping logic', 'Inventory'],
        examples: [
          { label: 'woo.junttila.dev (WooCommerce)', url: 'https://woo.junttila.dev/' },
          { label: 'store.junttila.dev (custom / Vendure)', url: 'https://store.junttila.dev/' }
        ]
      },
      {
        tag: '04',
        title: 'Custom build',
        sub: 'Tailored solution',
        price: "Let's talk",
        from: '',
        body: 'When you need more than the templates: a booking system, a customer portal, a custom app, or integrations with invoicing and other systems. We map your needs together first.',
        bullets: ['Custom build', 'Integrations', 'Larger project']
      }
    ],
    vatNote:
      'Prices are final: my business is VAT-exempt (small business threshold), so no VAT is added.',
    hourly: {
      tag: '05',
      title: 'Hourly work',
      sub: 'For everything else',
      price: '75€/h',
      lead: 'I bill actual hours only. Care-plan clients get 65€/h. Especially good for:',
      items: [
        { icon: '🐛', t: 'Fixes & changes', d: "Something broken or outdated? Let's fix it." },
        {
          icon: '🔗',
          t: 'Integrations & automation',
          d: 'Bookings, invoicing, forms and spreadsheets working together.'
        },
        {
          icon: '🤖',
          t: 'AI for your business',
          d: 'ChatGPT, Claude and friends put to practical use.'
        },
        {
          icon: '🔎',
          t: 'Speed & search visibility',
          d: "Slow site or can't be found on Google? I'll find out why."
        },
        { icon: '📊', t: 'Reports & data', d: 'Sales and visitor data you can understand.' },
        { icon: '🧭', t: 'Consulting', d: 'A second opinion on quotes and tech choices.' }
      ]
    },
    hostingTitle: 'Care & hosting',
    hostingBody:
      'Your site needs a home and some looking after. Pick a level and I handle the rest. No lock-in, cancel with one month notice.',
    hostingPlans: [
      {
        title: 'Basic',
        price: '29€/mo',
        body: 'Hosting, SSL certificate, updates and daily backups.'
      },
      {
        title: 'Plus',
        price: '59€/mo',
        body: 'Everything in Basic + 1 h of small changes per month and uptime monitoring: I know your site is down before you do.',
        featured: true
      },
      {
        title: 'Store',
        price: '99€/mo',
        body: 'For online stores: Plus + payment and plugin monitoring and 2 h of changes per month.'
      }
    ],
    hostingDiy:
      'Prefer to run it yourself? I can set the site up on your own server for a one-off fee (from 150€).',
    siteCheck: {
      kicker: 'free',
      title: 'Free website check-up',
      body: 'Is your current site slow, broken on mobile or invisible on Google? Send me the address and get a short report with suggestions within 2 business days. No strings attached.',
      cta: 'Request a check-up',
      prefill: 'Hi! I would like a free check-up for my website: '
    },
    workH: 'Recent work',
    aboutH: "Hi, I'm Niko",
    aboutBody1:
      "I've been doing web development for over six years across all kinds of projects. One thing keeps repeating: projects grow more complicated than they need to be, and simple things get explained in hard ways, sometimes to justify the price, sometimes just to make the work sound harder than it is.",
    aboutBody2:
      'I wanted to do it differently. So I freelance directly for people and small businesses: clear pricing, plain language, code that actually works.',
    aboutBody3: 'Outside of work I like lifting, hiking and swimming.',
    aboutStats: [
      ['6+', 'years of experience'],
      ['15+', 'sites in production'],
      ['100%', 'easy to understand']
    ],
    processH: 'How we work together',
    processSub: 'Simple. No long meetings, no jargon.',
    process: [
      {
        n: '01',
        t: 'Chat',
        d: 'Call, text or email. 15 minutes, free. We figure out what you actually need.'
      },
      {
        n: '02',
        t: 'Quote',
        d: 'Written quote, fixed price or hours. You know the cost before we start.'
      },
      {
        n: '03',
        t: 'Building',
        d: 'You see a working version of the site early on. You comment, I refine along the way. No end-of-project surprises.'
      },
      {
        n: '04',
        t: 'Launch & care',
        d: 'Site goes live and we walk through how you update it. With a care plan I keep it in shape from then on.'
      }
    ],
    testimonialsH: 'What clients say',
    testimonials: [
      {
        q: 'Niko built us a site that actually shows up and actually works. The whole thing was painless.',
        who: 'Susanna H.',
        sub: 'Hyvinvointikeskus Luxus',
        portfolioId: 'luxus'
      },
      {
        q: "He understood what I wanted even when I couldn't say it in code-speak. Clear price, no surprises.",
        who: 'Esa J.',
        sub: 'Esan Verhoilu',
        portfolioId: 'esan'
      },
      {
        q: "I got a portfolio site that's as easy to update as sending a text.",
        who: 'SAJ',
        sub: 'SAJ Art Commissions',
        portfolioId: 'saj'
      }
    ],
    blogH: 'Notes & guides',
    blogSub: 'Short reads on building a better internet, even on a small budget.',
    blog: [
      {
        slug: 'online-store-under-500',
        tag: 'How-to',
        t: 'An online store on a small budget, where to start?',
        d: '5 min read',
        date: 'Apr 2026'
      },
      {
        slug: 'ai-tools-for-small-business',
        tag: 'Notes',
        t: 'AI tools for small business owners, where to start',
        d: '8 min read',
        date: 'Mar 2026'
      },
      {
        slug: 'wordpress-still-a-pick',
        tag: 'Opinion',
        t: 'Why WordPress can still be your best pick',
        d: '6 min read',
        date: 'Feb 2026'
      }
    ],
    contactH: "Let's talk",
    contactBody: 'Simplest way: drop me a message. I usually reply the same day.',
    contactCta: 'Send email',
    contactPhoneLabel: 'Or call',
    contactForm: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      submit: 'Send message',
      submitting: 'Sending…',
      success: "Thanks for the message! I'll get back to you soon.",
      error: "Hmm, that didn't go through. Try again or email me directly.",
      required: 'Required',
      invalidEmail: 'Check the email address',
      privacyNote: 'I only use your details to reply to your message.'
    },
    footer: '© 2026 Niko Junttila · Kokkola, Finland',
    footerLinks: { privacy: 'Privacy policy', local: 'Websites in Kokkola' },
    ui: {
      visitSite: 'Visit site',
      viewSite: 'View site',
      prevWork: 'Previous work',
      nextWork: 'Next work',
      backHome: '← Home'
    },
    blogBack: '← Back to home',
    blogPlaceholder: 'Coming soon. This post is still being written. Check back later.',
    ai: {
      kicker: 'AI demo',
      title: 'Ask the AI for a rough estimate',
      sub: 'Describe your project briefly and the AI suggests which service tier fits. Replies stream in real time. The same kind of AI integration Niko builds for clients.',
      disclaimer:
        'Heads up: these are AI estimates. Always confirm the final price and timeline with Niko. Please do not enter personal data in the chat.',
      intro:
        "Hi! I'm Niko's AI assistant. Describe your project in a few sentences. What you need, who it's for, and any specifics. Then I'll suggest which service tier fits.",
      placeholder: 'e.g. "I want a one-page landing site for a small bakery with a contact form…"',
      send: 'Send',
      sending: 'Sending…',
      thinking: 'Thinking…',
      ctaContact: 'Sounds good? Get in touch with Niko →',
      errorRateLimit: 'Slow down a bit! Try again in a minute.',
      errorGeneric: 'Something went wrong. Try again or contact Niko directly.',
      clearChat: 'Clear chat',
      examples: [
        'I need an online store for handmade jewelry',
        'Our company site is old and slow, what would a redesign cost?',
        'I want online booking and a site in both Finnish and Swedish'
      ]
    },
    seo: {
      title: 'Web developer in Kokkola | junttila.dev',
      description:
        'Websites, online stores and care plans for small businesses in Kokkola and remotely. Niko Junttila, 6+ years of web development. Fixed prices, Finnish, Swedish and English.'
    },
    privacy: {
      seoTitle: 'Privacy policy · junttila.dev',
      title: 'Privacy policy',
      updated: `Updated ${UPDATED}`,
      sections: [
        {
          h: 'Controller',
          p: ['Niko Junttila, Kokkola, Finland. Privacy enquiries: niko@junttila.dev.']
        },
        {
          h: 'What I collect',
          p: [
            'Contact form: name, email address and the content of your message.',
            'AI estimate page: the messages you type. They are not stored on my server.',
            'No tracking or advertising cookies. The site only stores your language choice in a cookie (PARAGLIDE_LOCALE).'
          ]
        },
        {
          h: 'Purpose and legal basis',
          p: [
            'The data is used only to reply to you, prepare a quote and manage a possible client relationship. The legal basis is legitimate interest and steps prior to entering a contract.'
          ]
        },
        {
          h: 'Recipients and transfers',
          p: [
            'Form messages are delivered to my inbox via Resend (Resend Inc., USA) under EU Standard Contractual Clauses.',
            'AI estimate messages are sent to the Moonshot AI language model service, operated outside the EU, to generate a reply. Please do not enter personal data in the chat.',
            'I never sell or share your data for marketing.'
          ]
        },
        {
          h: 'Retention',
          p: [
            'Enquiries are kept as long as needed to handle them, at most 3 years after the last contact, unless accounting law requires longer.'
          ]
        },
        {
          h: 'Your rights',
          p: [
            'You can request access, correction or deletion of your data, or object to processing, by emailing niko@junttila.dev.',
            'You may lodge a complaint with the Finnish Data Protection Ombudsman (tietosuoja.fi).'
          ]
        }
      ]
    },
    local: {
      seoTitle: 'Websites for Kokkola businesses | junttila.dev',
      seoDescription:
        'Websites for Kokkola businesses at fixed prices. Landing page from 690€, business site from 1 290€, care plans from 29€/mo. Local developer, Finnish and Swedish.',
      kicker: 'Kokkola · Central Ostrobothnia',
      h1: 'Websites for Kokkola businesses',
      lead: "I'm Niko Junttila, a web developer based in Kokkola. I build fast websites and online stores that show up on Google, at fixed prices, and take care of maintenance for you. Happy to meet over coffee.",
      sections: [
        {
          h: 'Why a local developer?',
          p: [
            'You get someone you can call and meet in person. I know the local market and that in Kokkola a site often needs to work in both Finnish and Swedish.',
            'No agency overhead and no VAT on top: you pay for the work itself.'
          ]
        },
        {
          h: 'Who is it for?',
          p: [
            'Craftspeople, beauty and wellness businesses, restaurants, construction and service companies, associations, and anyone whose current site is slow, outdated or missing.'
          ]
        },
        {
          h: 'What you get',
          p: [
            'A fast mobile-friendly site, Google Business Profile hookup, contact form and clear instructions. Optionally a bilingual (FI/SV) site, online booking or an online store.'
          ]
        }
      ],
      pricesH: 'Prices',
      cta: 'Get a free quote',
      ctaSecondary: 'Free website check-up'
    }
  },

  sv: {
    nav: {
      services: 'Tjänster',
      work: 'Arbeten',
      about: 'Om mig',
      process: 'Process',
      blog: 'Blogg',
      contact: 'Kontakta mig',
      ai: 'AI-uppskattning'
    },
    sectionKickers: {
      services: 'tjänster',
      work: 'arbeten',
      about: 'om mig',
      process: 'process',
      testimonials: 'omdömen',
      reading: 'läsning',
      contact: 'kontakt'
    },
    hero: {
      kicker: 'Frilansutvecklare · Karleby / distans',
      title1: 'Webbplatser',
      title2: 'som jobbar för dig.',
      title3: '',
      body: 'Jag heter Niko och har över sex års erfarenhet av webbutveckling. Jag bygger webbplatser, webbutiker och integrationer för småföretag i Karleby och på distans i hela Finland. Tydliga priser, enkelt språk, och jag sköter din webbplats även efter lanseringen.',
      cta1: 'Begär offert',
      cta2: 'Se mina arbeten',
      meta: ['6+ års erfarenhet', 'Svenska, suomeksi & English', 'Underhåll från 29€/mån'],
      stickers: ['hej!', 'hei!', 'SV · FI']
    },
    servicesH: 'Vad jag kan göra för dig',
    servicesSub:
      'Tydliga startpriser och en fast offert innan vi börjar. Inga dolda avgifter: du vet direkt vad du får och vad det kostar.',
    servicesExampleLabel: 'Exempel',
    services: [
      {
        tag: '01',
        title: 'Presentationssida',
        sub: 'Företagssida på en sida',
        price: '690€',
        from: 'från',
        body: 'En snabb, mobilvänlig sida som syns på Google, berättar vad du gör och får kunder att höra av sig. Passar enskilda företagare, konstnärer och föreningar.',
        bullets: ['Mobil & snabb', 'Synlig på Google', 'Kontaktformulär'],
        examples: [{ label: 'esanverhoilu.fi', url: 'https://www.esanverhoilu.fi/' }]
      },
      {
        tag: '02',
        title: 'Företagswebbplats',
        sub: 'WordPress, du uppdaterar själv',
        price: '1 290€',
        from: 'från',
        body: 'En webbplats med flera sidor där du själv lägger upp nyheter, bilder och erbjudanden. Skriftliga instruktioner och genomgång ingår. Tvåspråkig version (SV/FI) som tillägg.',
        bullets: ['Genomgång', 'Lätt att uppdatera', 'Tvåspråkig'],
        examples: [
          { label: 'hyvinvointikeskusluxus.com', url: 'https://www.hyvinvointikeskusluxus.com/' }
        ]
      },
      {
        tag: '03',
        title: 'Webbutik',
        sub: 'Öppet dygnet runt',
        price: '2 490€',
        from: 'från',
        body: 'Två alternativ: WooCommerce, som du enkelt kan anpassa själv, eller en skräddarsydd butik byggd på Vendure, som är snabbare och mer flexibel.',
        bullets: ['Betalningar', 'Fraktlogik', 'Lagerhantering'],
        examples: [
          { label: 'woo.junttila.dev (WooCommerce)', url: 'https://woo.junttila.dev/' },
          { label: 'store.junttila.dev (skräddarsydd / Vendure)', url: 'https://store.junttila.dev/' }
        ]
      },
      {
        tag: '04',
        title: 'Större projekt',
        sub: 'Skräddarsydd lösning',
        price: 'Enligt avtal',
        from: '',
        body: 'När du behöver mer än färdiga mallar: bokningssystem, kundportal, egen app eller integrationer med fakturering och andra system. Vi går igenom dina behov först.',
        bullets: ['Skräddarsytt', 'Integrationer', 'Längre projekt']
      }
    ],
    vatNote:
      'Priserna är slutpriser: min verksamhet är momsfri (ringa verksamhet), så ingen moms tillkommer.',
    hourly: {
      tag: '05',
      title: 'Timarbete',
      sub: 'För allt annat',
      price: '75€/h',
      lead: 'Jag fakturerar bara faktiska timmar. Underhållskunder 65€/h. Passar särskilt för:',
      items: [
        { icon: '🐛', t: 'Rättelser & ändringar', d: 'Något trasigt eller föråldrat? Vi fixar det.' },
        {
          icon: '🔗',
          t: 'Integrationer & automation',
          d: 'Bokning, fakturering, formulär och Excel som fungerar ihop.'
        },
        {
          icon: '🤖',
          t: 'AI i företaget',
          d: 'ChatGPT, Claude och andra verktyg i praktiskt bruk.'
        },
        {
          icon: '🔎',
          t: 'Hastighet & synlighet',
          d: 'Långsam sida eller syns inte på Google? Jag tar reda på varför.'
        },
        { icon: '📊', t: 'Rapporter & data', d: 'Försäljnings- och besöksdata i tydlig form.' },
        { icon: '🧭', t: 'Konsultation', d: 'En andra åsikt om offerter och teknikval.' }
      ]
    },
    hostingTitle: 'Underhåll & hosting',
    hostingBody:
      'Din webbplats behöver ett hem och lite omsorg. Välj nivå så sköter jag resten. Ingen bindningstid, en månads uppsägning.',
    hostingPlans: [
      {
        title: 'Bas',
        price: '29€/mån',
        body: 'Hosting, SSL-certifikat, uppdateringar och dagliga säkerhetskopior.'
      },
      {
        title: 'Plus',
        price: '59€/mån',
        body: 'Allt i Bas + 1 h mindre ändringar per månad och driftövervakning: jag vet att sidan ligger nere innan du gör det.',
        featured: true
      },
      {
        title: 'Butik',
        price: '99€/mån',
        body: 'För webbutiker: Plus + övervakning av betalningar och tillägg samt 2 h ändringar per månad.'
      }
    ],
    hostingDiy:
      'Vill du sköta det själv? Jag installerar sidan på din egen server mot en engångsavgift (från 150€).',
    siteCheck: {
      kicker: 'gratis',
      title: 'Gratis snabbkoll av din webbplats',
      body: 'Är din nuvarande sida långsam, trasig i mobilen eller osynlig på Google? Skicka adressen så får du en kort rapport med förbättringsförslag inom 2 arbetsdagar. Helt utan förpliktelser.',
      cta: 'Beställ snabbkoll',
      prefill: 'Hej! Jag skulle vilja ha en gratis snabbkoll av min webbplats: '
    },
    workH: 'Utvalda arbeten',
    aboutH: 'Hej, jag heter Niko',
    aboutBody1:
      'Jag har jobbat med webbutveckling i över sex år i alla slags projekt. En sak återkommer: projekt blir mer komplicerade än de behöver vara, och enkla saker förklaras krångligt, ibland för att motivera priset, ibland för att arbetet ska låta svårare än det är.',
    aboutBody2:
      'Jag ville göra det annorlunda. Därför frilansar jag direkt för människor och småföretag: tydligt pris, enkelt språk, kod som fungerar.',
    aboutBody3: 'På fritiden gillar jag att träna på gym, vandra och simma.',
    aboutStats: [
      ['6+', 'års erfarenhet'],
      ['15+', 'webbplatser i drift'],
      ['100%', 'på begriplig svenska']
    ],
    processH: 'Så här jobbar vi',
    processSub: 'Enkelt. Inga långa möten, ingen jargong.',
    process: [
      {
        n: '01',
        t: 'Planering',
        d: 'Samtal, sms eller e-post. 15 minuter, gratis. Vi tar reda på vad du verkligen behöver.'
      },
      {
        n: '02',
        t: 'Offert',
        d: 'Skriftlig offert, fast pris eller timmar. Du vet kostnaden innan vi börjar.'
      },
      {
        n: '03',
        t: 'Byggande',
        d: 'Du ser en fungerande version tidigt. Du kommenterar, jag finslipar längs vägen. Inga överraskningar i slutet.'
      },
      {
        n: '04',
        t: 'Lansering & underhåll',
        d: 'Sidan går live och vi går igenom hur du uppdaterar den. Med ett underhållsavtal håller jag den i skick framöver.'
      }
    ],
    testimonialsH: 'Vad kunderna säger',
    testimonials: [
      {
        q: 'Niko gjorde en webbplats åt oss som verkligen syns och fungerar. Samarbetet var smidigt.',
        who: 'Susanna H.',
        sub: 'Hyvinvointikeskus Luxus',
        portfolioId: 'luxus'
      },
      {
        q: 'Han förstod vad jag ville även när jag inte kunde säga det på kodspråk. Tydligt pris, inga överraskningar.',
        who: 'Esa J.',
        sub: 'Esan Verhoilu',
        portfolioId: 'esan'
      },
      {
        q: 'Jag fick en portfoliosida som är lika lätt att uppdatera som att skicka ett sms.',
        who: 'SAJ',
        sub: 'SAJ Art Commissions',
        portfolioId: 'saj'
      }
    ],
    blogH: 'Tankar och guider',
    blogSub: 'Korta texter om hur man gör ett bättre internet, även med liten budget.',
    blog: [
      {
        slug: 'online-store-under-500',
        tag: 'Guide',
        t: 'Webbutik med liten budget, var börjar man?',
        d: '5 min läsning',
        date: 'April 2026'
      },
      {
        slug: 'ai-tools-for-small-business',
        tag: 'Lärdom',
        t: 'AI-verktyg för småföretagare, var börjar man',
        d: '8 min läsning',
        date: 'Mars 2026'
      },
      {
        slug: 'wordpress-still-a-pick',
        tag: 'Åsikt',
        t: 'Varför WordPress fortfarande kan vara ditt bästa val',
        d: '6 min läsning',
        date: 'Feb 2026'
      }
    ],
    contactH: 'Hör av dig',
    contactBody: 'Enklast är att skicka ett meddelande. Jag svarar oftast samma dag.',
    contactCta: 'Skicka e-post',
    contactPhoneLabel: 'Eller ring',
    contactForm: {
      name: 'Namn',
      email: 'E-post',
      message: 'Meddelande',
      submit: 'Skicka meddelande',
      submitting: 'Skickar…',
      success: 'Tack för ditt meddelande! Jag svarar snart.',
      error: 'Hoppsan, meddelandet gick inte iväg. Försök igen eller skicka e-post direkt.',
      required: 'Obligatoriskt fält',
      invalidEmail: 'Kontrollera e-postadressen',
      privacyNote: 'Jag använder dina uppgifter endast för att svara på ditt meddelande.'
    },
    footer: '© 2026 Niko Junttila · Karleby, Finland',
    footerLinks: { privacy: 'Dataskyddsbeskrivning', local: 'Webbplatser Karleby' },
    ui: {
      visitSite: 'Besök sidan',
      viewSite: 'Se sidan',
      prevWork: 'Föregående arbete',
      nextWork: 'Nästa arbete',
      backHome: '← Startsidan'
    },
    blogBack: '← Tillbaka till startsidan',
    blogPlaceholder: 'Kommer snart. Den här texten är ännu under arbete. Titta in senare.',
    ai: {
      kicker: 'AI-demo',
      title: 'Be AI:n om en grov uppskattning',
      sub: 'Beskriv ditt projekt kort så föreslår AI:n vilken tjänstenivå som passar. Svaren strömmas i realtid. Samma slags AI-integration som Niko bygger åt sina kunder.',
      disclaimer:
        'Obs: detta är AI-uppskattningar. Bekräfta alltid slutligt pris och tidtabell med Niko. Skriv inga personuppgifter i chatten.',
      intro:
        'Hej! Jag är Nikos AI-assistent. Beskriv ditt projekt med några meningar: vad du behöver, vem det är för och om du har något särskilt i tankarna. Jag uppskattar vilken tjänstenivå det motsvarar.',
      placeholder:
        'T.ex. "Jag vill ha en presentationssida för ett litet bageri med kontaktformulär…"',
      send: 'Skicka',
      sending: 'Skickar…',
      thinking: 'Funderar…',
      ctaContact: 'Låter det bra? Kontakta Niko →',
      errorRateLimit: 'Sakta ner lite! Försök igen om en minut.',
      errorGeneric: 'Något gick fel. Försök igen eller kontakta Niko direkt.',
      clearChat: 'Rensa chatten',
      examples: [
        'Jag behöver en webbutik för handgjorda smycken',
        'Vår företagssida är gammal och långsam, vad kostar en förnyelse?',
        'Jag vill ha bokning och en sida på både svenska och finska'
      ]
    },
    seo: {
      title: 'Webbplatser Karleby | junttila.dev, frilansande webbutvecklare',
      description:
        'Webbplatser, webbutiker och underhåll för småföretag i Karleby och på distans. Niko Junttila, 6+ år av webbutveckling. Fasta priser, på svenska och finska.'
    },
    privacy: {
      seoTitle: 'Dataskyddsbeskrivning · junttila.dev',
      title: 'Dataskyddsbeskrivning',
      updated: `Uppdaterad ${UPDATED}`,
      sections: [
        {
          h: 'Personuppgiftsansvarig',
          p: ['Niko Junttila, Karleby. Frågor om dataskydd: niko@junttila.dev.']
        },
        {
          h: 'Vilka uppgifter jag samlar in',
          p: [
            'Kontaktformuläret: namn, e-postadress och meddelandets innehåll.',
            'AI-uppskattningssidan: meddelandena du skriver. De sparas inte på min server.',
            'Inga spårnings- eller reklamkakor. Webbplatsen sparar endast ditt språkval i en kaka (PARAGLIDE_LOCALE).'
          ]
        },
        {
          h: 'Ändamål och rättslig grund',
          p: [
            'Uppgifterna används endast för att svara dig, göra en offert och sköta ett eventuellt kundförhållande. Grunden är berättigat intresse och åtgärder före avtal.'
          ]
        },
        {
          h: 'Mottagare och överföringar',
          p: [
            'Formulärmeddelanden levereras till min e-post via Resend (Resend Inc., USA) med stöd av EU:s standardavtalsklausuler.',
            'Meddelanden i AI-uppskattningen skickas till Moonshot AI:s språkmodelltjänst utanför EU för att generera ett svar. Skriv därför inga personuppgifter i chatten.',
            'Jag säljer eller lämnar aldrig ut uppgifter för marknadsföring.'
          ]
        },
        {
          h: 'Lagringstid',
          p: [
            'Förfrågningar sparas så länge det behövs, högst 3 år efter senaste kontakt, om inte bokföringslagen kräver längre tid.'
          ]
        },
        {
          h: 'Dina rättigheter',
          p: [
            'Du kan begära tillgång till, rättelse eller radering av dina uppgifter, eller invända mot behandlingen, genom att mejla niko@junttila.dev.',
            'Du kan lämna klagomål till dataombudsmannens byrå (tietosuoja.fi).'
          ]
        }
      ]
    },
    local: {
      seoTitle: 'Webbplatser för företag i Karleby | junttila.dev',
      seoDescription:
        'Webbplatser för företag i Karleby till fasta priser. Presentationssida från 690€, företagswebbplats från 1 290€, underhåll från 29€/mån. Lokal utvecklare, på svenska och finska.',
      kicker: 'Karleby · Mellersta Österbotten',
      h1: 'Webbplatser för företag i Karleby',
      lead: 'Jag heter Niko Junttila och är webbutvecklare i Karleby. Jag bygger snabba webbplatser och webbutiker som syns på Google, till fast pris, och sköter underhållet åt dig. Vi kan gärna träffas över en kopp kaffe.',
      sections: [
        {
          h: 'Varför en lokal utvecklare?',
          p: [
            'Du får någon du kan ringa och träffa personligen. Jag känner regionen och vet att en webbplats i Karleby ofta behöver fungera på både svenska och finska.',
            'Inga byråkostnader och ingen moms ovanpå: du betalar för själva arbetet.'
          ]
        },
        {
          h: 'För vem?',
          p: [
            'Hantverkare, skönhets- och välmåendeföretag, restauranger, bygg- och serviceföretag, föreningar och alla vars nuvarande sida är långsam, föråldrad eller saknas helt.'
          ]
        },
        {
          h: 'Vad du får',
          p: [
            'En snabb, mobilvänlig sida, koppling till Googles företagsprofil, kontaktformulär och tydliga instruktioner. Vid behov en tvåspråkig webbplats (SV/FI), bokning eller webbutik.'
          ]
        }
      ],
      pricesH: 'Priser',
      cta: 'Begär en gratis offert',
      ctaSecondary: 'Gratis snabbkoll av webbplatsen'
    }
  }
};

export type PortfolioItem = {
  id: 'saj' | 'esan' | 'luxus' | 'store' | 'analytics';
  name: string;
  url: string;
  href: string;
  image: string | [string, string];
  tag: Record<Lang, string>;
  year: string;
  desc: Record<Lang, string>;
  palette: [string, string, string, string];
};

// Client work first; personal/demo projects after. Hobby projects (Discord bot,
// JSON tool, old personal site) are intentionally left out of the sales site.
export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'luxus',
    name: 'Hyvinvointikeskus Luxus',
    url: 'hyvinvointikeskusluxus.com',
    href: 'https://www.hyvinvointikeskusluxus.com/',
    image: '/hkl.png',
    tag: { fi: 'Verkkokauppa', en: 'E-commerce', sv: 'Webbutik' },
    year: '2024',
    desc: {
      fi: 'Hyvinvointialan verkkokauppa, kurssit ja varaukset.',
      en: 'Wellness store with courses and bookings.',
      sv: 'Webbutik för välmåendebranschen med kurser och bokningar.'
    },
    palette: ['#A57FB8', '#6B4C82', '#1F1729', '#F2EAF5']
  },
  {
    id: 'esan',
    name: 'Esan Verhoilu',
    url: 'esanverhoilu.fi',
    href: 'https://www.esanverhoilu.fi/',
    image: '/esanverhoilu.png',
    tag: { fi: 'Yrityssivu', en: 'Business site', sv: 'Företagssida' },
    year: '2025',
    desc: {
      fi: 'Verhoiluyrityksen sivu. Galleria, palvelut, yhteystiedot.',
      en: 'Upholstery business site. Gallery, services, contact info.',
      sv: 'Webbplats för en tapetserare. Galleri, tjänster och kontaktuppgifter.'
    },
    palette: ['#7A4B2A', '#C99A6E', '#2A1810', '#EFE2D0']
  },
  {
    id: 'saj',
    name: 'SAJ Art Commissions',
    url: 'sajportfolio.com',
    href: 'https://www.sajportfolio.com/',
    image: '/saj.png',
    tag: { fi: 'Portfolio & galleria', en: 'Portfolio & gallery', sv: 'Portfolio & galleri' },
    year: '2026',
    desc: {
      fi: 'Taiteilijan tilaussivu. Portfolio, galleria ja tilauslomake.',
      en: 'Artist commission site. Portfolio, gallery and order form.',
      sv: 'Beställningssida för en konstnär. Portfolio, galleri och beställningsformulär.'
    },
    palette: ['#F4B98A', '#D97D4B', '#3A2418', '#FCEDD8']
  },
  {
    id: 'store',
    name: 'Vendure Storefront',
    url: 'store.junttila.dev',
    href: 'https://store.junttila.dev/',
    image: '/store.png',
    tag: { fi: 'Verkkokaupan pohja', en: 'E-commerce starter', sv: 'Webbutiksmall' },
    year: '2025',
    desc: {
      fi: 'Esimerkkikauppa, jota käytetään pohjana uusien verkkokauppojen nopeaan rakentamiseen. Backendinä Vendure (vendure.io).',
      en: 'Example storefront used as a base to quickly spin up new e-commerce sites. Powered by the Vendure (vendure.io) headless commerce backend.',
      sv: 'Exempelbutik som används som grund för att snabbt bygga nya webbutiker. Backend: Vendure (vendure.io).'
    },
    palette: ['#F08A5D', '#1B2540', '#0B1226', '#F4ECDE']
  },
  {
    id: 'analytics',
    name: 'analytics.junttila.dev',
    url: 'analytics.junttila.dev',
    href: 'https://analytics.junttila.dev',
    image: '/analytics.png',
    tag: { fi: 'Oma työkalu', en: 'My own tool', sv: 'Eget verktyg' },
    year: '2024',
    desc: {
      fi: 'Yksityisyyttä kunnioittava kävijäanalytiikka pienille sivustoille.',
      en: 'Privacy-respecting site analytics for small websites.',
      sv: 'Integritetsvänlig besöksstatistik för små webbplatser.'
    },
    palette: ['#C4B5FD', '#E8C77A', '#3A332A', '#F5EFE2']
  }
];

export const CONTACT = {
  email: 'niko@junttila.dev',
  phone: '+358 45 206 5808',
  phoneClean: '+358452065808',
  github: 'github.com/nikojunttila'
};

export const SITE_URL = 'https://junttila.dev';

/** Path prefix for a locale (fi is the base locale, served without prefix). */
export function localePrefix(lang: Lang): string {
  return lang === 'fi' ? '' : `/${lang}`;
}

export const theme = {
  bg: '#F6F1E4',
  bgAlt: '#E8E2CB',
  paper: '#FFFCF3',
  ink: '#1A1A1A',
  inkSoft: '#4A4540',
  mint: '#A8D5B8',
  mintDeep: '#5C9A7B',
  sun: '#F4C95D',
  coral: '#B0421E',
  pink: '#F0B7B7',
  display: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
  body: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace'
};

export function findBlogPost(slug: string): Record<Lang, BlogPost> | null {
  const i = COPY.fi.blog.findIndex((b) => b.slug === slug);
  if (i < 0) return null;
  return { fi: COPY.fi.blog[i], en: COPY.en.blog[i], sv: COPY.sv.blog[i] };
}
