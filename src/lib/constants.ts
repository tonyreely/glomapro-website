import type { Testimonial, PortfolioClient, FAQItem, NavLink, ImplementationStep, ComparisonItem } from '@/types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Testimoniale', href: '#testimonials' },
  { label: 'Portofoliu', href: '#portfolio' },
  { label: 'Rezultate', href: '#results' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Studii de caz', href: '#case-studies' },
  { label: 'Faq', href: '#faq' },
];

export const CTA_LINK = '#';
export const CTA_TEXT = 'Aplică Pentru O Consultanță Gratuită';

// ===== HERO =====
export const HERO = {
  subtitle: 'SĂTUL DE LIKE-URI FĂRĂ COMENZI?',
  titleMain: 'Crește vânzările',
  titleLines: ['fără stresul de a ghici', 'ce reclame funcționează.'],
  description: 'Lăsăm „arta" pentru alții. Noi construim campanii video cu un singur scop:',
  descriptionLine2: 'să-ți aducă clienți noi și să-i fidelizeze pe cei existenți.',
} as const;

// ===== TESTIMONIALS =====
export const TESTIMONIALS: Testimonial[] = [
  {
    text: '„GlomaPro este partenerul meu de marketing de încredere. Nimic nu este mai încurajator decât să lucrezi cu cineva care are în vedere cele mai bune obiective și succesul afacerii tale. În prezent, ne ajută cu rularea campaniilor de marketing pe social media și nu le pot mulțumi îndeajuns pentru rezultatele pe care strategiile și planurile lor de acțiune le generează."',
    name: 'Omar S.',
    avatar: '/images/avatars/omar.jpeg',
  },
  {
    text: '„Lucrăm cu GlomaPro de mai bine de 12 luni. Sunt responsabili pentru Marketingul nostru de Performanță pe Social Media și au făcut o treabă grozavă până acum. Au o înțelegere remarcabilă a instrumentelor și tendințelor din piață, inclusiv schimbările algoritmilor Facebook și Instagram, ceea ce este crucial pentru îmbunătățirile noastre constante. GlomaPro dă dovadă de creativitate și curaj în a testa noi moduri de a crea și livra conținut. Suntem încântați să îi avem alături și nu ezităm să îi recomandăm pentru alte proiecte."',
    name: 'Andri S.',
    avatar: '/images/avatars/andri.jpeg',
  },
  {
    text: '„GlomaPro este un partener foarte competent și strategic - nu doar că oferă rezultate de business măsurabile, dar este și o plăcere să lucrezi cu ei. Recomand GlomaPro pentru publicitatea pe Instagram."',
    name: 'Benjamin R.',
    avatar: '/images/avatars/benjamin.jpeg',
  },
  {
    text: '„Mi-a fost foarte ușor să lucrez și să comunic cu GlomaPro - abordarea directă a făcut proiectul plăcut. De asemenea, sunt extrem de orientați spre rezultate și date. Recomand cu siguranță GlomaPro pentru o experiență de lucru excelentă."',
    name: 'Anghel A.',
    avatar: '/images/avatars/anghel.png',
  },
];

// ===== VIDEO QUOTE =====
export const VIDEO = {
  embedUrl: 'https://www.youtube.com/embed/x8O9zaiVF6o',
  quote: '\u201cCâștig bani... generăm 100% ROI în câteva zile + profit.\u201d \u2013 Ryan Viguerie',
} as const;

// ===== CLIENT LOGOS =====
export const CLIENT_LOGOS = [
  { src: '/images/clients/client-1.png', alt: 'Bosch', wide: true },
  { src: '/images/clients/client-2.png', alt: '8fit', wide: false },
  { src: '/images/clients/client-3.png', alt: 'Miss Sophie', wide: true },
  { src: '/images/clients/client-4.png', alt: 'Solaris', wide: false },
  { src: '/images/clients/client-5.png', alt: 'Oh!Good', wide: true },
];

// ===== PORTFOLIO =====
export const PORTFOLIO_HEADING = {
  title: 'Uite ce înseamnă<br/><span class="text-primary">Reclame Care Vând</span>',
} as const;

export const PORTFOLIO_CLIENTS: PortfolioClient[] = [
  {
    name: 'Solaris',
    meta: '',
    description: 'Energie solară accesibilă, creative video care au crescut conversiile cu peste 180%.',
    gradient: 'linear-gradient(160deg, #001845 0%, #0050ff 50%, #0caeff 100%)',
    imageSrc: '/images/portfolio/solaris.svg',
    videoSrc: '/videos/solaris.mp4',
  },
  {
    name: 'Oh!Good',
    meta: '',
    description: 'Gusturi autentice românești, conținut video care a generat vânzări record online.',
    gradient: 'linear-gradient(160deg, #5c2d00 0%, #ff6b35 50%, #ffd9a1 100%)',
    imageSrc: '/images/portfolio/ohgood.svg',
    videoSrc: '/videos/ohgood.mp4',
  },
  {
    name: 'Miss Sophie',
    meta: '',
    description: 'Brand de frumusețe premium, reclame video care au redus CPA cu 45%.',
    gradient: 'linear-gradient(160deg, #4a0028 0%, #e91e8c 50%, #ff6b9d 100%)',
    imageSrc: '/images/portfolio/misssophie.svg',
    videoSrc: '/videos/misssophie.mp4',
  },
  {
    name: 'Răzvan Idicel',
    meta: '',
    description: 'Inovație în îngrijire personală, campanii video cu ROAS de peste 3x.',
    gradient: 'linear-gradient(160deg, #003d3d 0%, #0bf6dc 50%, #00deff 100%)',
    imageSrc: '/images/portfolio/idicel.svg',
    videoSrc: '/videos/idicel.mp4',
  },
];

// ===== RESULTS =====
export const RESULTS = {
  heading: 'Venituri multiplicate<br/><span class="text-primary results-underline-text">de 9 ori în doar 12 luni...</span>',
  chartTitle: 'Evoluția Ratei de Conversie (CR %)',
  copyTitle: '<span class="text-primary">+891% creștere a veniturilor.</span><br/>Schimbând un singur lucru: <u>Video-ul.</u>',
  copyParagraphs: [
    'Un e-commerce cu un produs excelent, dar cu o rată de conversie de doar 1.32%.<br/>De ce? Pentru că reclamele lor erau generice și corporatiste.',
    'Nu aveau nicio putere de convingere.<br/>Așa că am oprit imediat abordarea clasică.',
    'Nu am mai ghicit ce arată bine.<br/>Am injectat <u>autenticitate</u>: oameni reali, voci locale, mesaje care lovesc direct în durerea clientului.<br/>Apoi am testat.',
    'Am încetat să tratăm video-ul ca pe un element de design.<br/>L-am pus la treabă.',
    'Rezultatul? <u>În luna a doua, rata de conversie a urcat la 3.72%.</u><br/>ROAS-ul a devenit stabil la 3.63x.<br/>Iar veniturile totale au crescut cu <span class="text-primary font-bold">891%</span>.',
  ],
  bottomText: 'Fără să mărim bugetul. Fără să schimbăm produsul clientului.<br/>Doar lăsând datele și sistemul să înlocuiască presupunerile.',
  annotations: [
    { color: 'blue' as const, text: 'Punctul de plecare: Reclame traduse mecanic. Zero adaptare la piața locală.' },
    { color: 'cyan' as const, text: 'Implementare GlomaPro: Lansare video UGC și mesaje native.' },
    { color: 'teal' as const, text: 'Sistem stabilizat: ROAS maxim de 3.63x susținut de un flux constant de reclame video.' },
  ],
  dataPoints: [
    { label: '1.32%', x: 80, y: 261 },
    { label: '3.72%', x: 160, y: 124 },
    { label: '4.16%', x: 480, y: 80 },
  ],
} as const;

// ===== WHY BRANDS FAIL =====
export const READERS = {
  heading: 'Reclame impecabile.<br/>Performanță zero.<br/><span class="text-primary">Cum e posibil?</span>',
  subtitle: 'Multe branduri confundă videografia bună cu marketingul bun. Reclamele sunt filmate impecabil. Și totuși, nu vând. De ce?',
  bullets: [
    {
      bold: 'Estetica adună like-uri, dar psihologia aduce bani.',
      text: 'Nu poți scala o afacere doar cu materiale care arată bine.',
    },
    {
      bold: 'Atenția se câștigă sau se pierde în 2 secunde.',
      text: 'Dacă la început clientul nu își vede problema, ai pierdut vizualizarea.',
    },
    {
      bold: 'Încrederea vine din autenticitate.',
      text: 'Dacă nu folosești voci autentice și dovezi reale, oamenii nu vor scoate cardul.',
    },
  ],
  conclusion: 'Rezultatul abordării clasice? Rămâi cu vizualizări. Nu cu vânzări.<br/>De aceea, la Gloma Pro nu ghicim ce „arată bine".<br/>Testăm zeci de unghiuri, mesaje și psihologii până găsim reclama care vinde.',
  legendRed: 'Reclame clasice',
  legendCyan: 'Reclame GlomaPro',
  nodeLabels: ['Luna 1', 'Luna 2', 'Luna 3', 'Luna 4'] as readonly string[],
  comparison: {
    headers: { traditional: 'Agenție Clasică', glomapro: 'GlomaPro' },
    rows: [
      { label: 'Obiectiv Principal', traditional: 'Aprecieri & Estetică', glomapro: 'Conversii & ROAS' },
      { label: 'Volum Testare', traditional: '1-2 Variante „Perfecte"', glomapro: '50+ Variante / Lună' },
      { label: 'Tip Conținut', traditional: 'Corporatist / Scriptat', glomapro: 'UGC Autentic & Nativ' },
      { label: 'Decizii bazate pe', traditional: 'Speranță & Presupuneri', glomapro: 'Date Matematice' },
    ],
  },
} as const;

// ===== PROVEN SYSTEM =====
export const PROVEN = {
  heading: '30.000€ dintr-un singur video.',
  subtitle: 'Nu a fost noroc. A fost un sistem de peste 100 de teste.',
} as const;

// ===== COMPARISON =====
export const COMPARISON = {
  heading: 'Why are our clients\u2019 results so good?',
  subtitle: 'Easy: We don\u2019t run the usual strategies for online businesses - we create ads specifically for fiction authors. This means:',
  items: [
    {
      platform: 'Meta Ads',
      competitorTitle: 'Meta Ads Agencies',
      competitorText: 'Standard e-commerce strategies that never work for authors.',
      glomaTitle: 'Gloma Pro',
      glomaText: 'Proven strategies that have worked specifically for fiction authors for almost a decade.',
    },
    {
      platform: 'Amazon Ads',
      competitorTitle: 'Amazon Ads Agencies',
      competitorText: 'Isolated ads that don\u2019t align with the overall marketing strategy.',
      glomaTitle: 'Gloma Pro',
      glomaText: 'We already know what works in each genre, and with our help, your books will reach the right readers.',
    },
    {
      platform: 'Amazon DSP',
      competitorTitle: 'Managed Amazon DSP Ads',
      competitorText: 'A minimum spend of $50,000 USD with hit-or-miss results and little control over the outcomes.',
      glomaTitle: 'Gloma Pro',
      glomaText: 'No minimum spend commitments. DSP ads are one of the most efficient tools for attracting high-quality readers.',
    },
  ] as ComparisonItem[],
} as const;

// ===== SUCCESS STORIES =====
export const SUCCESS = {
  heading: 'More Author Success Stories',
  subtitle: 'See the tangible results we\u2019ve helped authors achieve - and what\u2019s possible for you.',
} as const;

// ===== HOW TO WORK =====
export const WORK_STEPS = [
  { title: 'STEP 1', description: 'Complete the questionnaire - Provide us with some details about your author business.' },
  { title: 'STEP 2', description: 'Schedule a time - Book a free meeting in our calendar at a time that works best for you.' },
  { title: 'STEP 3', description: 'Strategy - During your strategy session we\u2019ll develop a plan and determine if we can help you.' },
];

export const WORK_HEADING = {
  title: 'How you can work with us',
  subtitle: 'Due to the high number of requests we are forced to select who (not) to work with. This is why we only select the authors with the highest potential for success.',
} as const;

// ===== STRATEGY SESSION =====
export const STRATEGY = {
  heading: 'What happens in the Strategy Session?',
  text: 'Before we work together, we will analyze your books in a free initial consultation to see if we can help you. We will then develop a marketing plan for your books so that it regularly brings in new readers.',
} as const;

// ===== SOCIAL PROOF =====
export const SOCIAL_PROOF_HEADING = 'See why hundreds of authors value our expertise...';

// ===== IMPLEMENTATION =====
export const IMPLEMENTATION = {
  heading: '4 Faze de Creștere',
  subtitle: '',
  steps: [
    { number: 'Săptămâna 01', title: 'Apelul de onboarding', description: 'Ne oferi detaliile esențiale despre afacerea și clienții tăi. Folosim aceste informații ca să înțelegem exact ce trebuie să comunice noile tale reclame video.', timeInvestment: 'Investiția ta de timp: 30 de minute' },
    { number: 'Săptămâna 02', title: 'Auditul reclamelor', description: 'Ne uităm în contul tău ca să vedem clar unde pierzi bani și ce abordări nu au funcționat în trecut. Îți arătăm planul nou de acțiune, iar tu doar ne dai un scurt acord.', timeInvestment: 'Investiția ta de timp: 15 minute' },
    { number: 'Săptămâna 03', title: 'Producția și strategia', description: 'Echipa noastră creează reclamele video. Stabilim exact costul la care vrem să aducem un client nou și pregătim totul pentru lansare. Totul este gestionat de noi.', timeInvestment: 'Investiția ta de timp: 0 minute' },
    { number: 'Săptămâna 04', title: 'Testare, volum și scalare', description: 'Din acest punct, preluăm tot procesul. Lansăm testele, lăsăm datele să aleagă video-ul câștigător și creștem bugetul pe ce aduce vânzări reale. Tu doar te uiți pe rezultate.', timeInvestment: 'Investiția ta de timp: 0 minute' },
  ] as ImplementationStep[],
} as const;

// ===== FAQ =====
export const FAQ_ITEMS: FAQItem[] = [
  { question: 'Cât costă serviciile noastre?', answer: 'Nu avem pachete standardizate. Ne concentrăm pe parteneriate pe termen lung și lucrăm pe un model bazat pe performanță. Programează o sesiune de strategie gratuită ca să înțelegem exact unde se află afacerea ta și să discutăm structura de preț.' },
  { question: 'Garantați rezultatele?', answer: 'Nu. Oricine garantează rezultate în marketing minte. Ceea ce facem, în schimb, este să fim extrem de selectivi. Acceptăm doar afacerile unde datele ne arată de la început că avem șanse maxime să scalăm. Minimizăm riscul prin testare, nu prin promisiuni.' },
  { question: 'În cât timp apar rezultatele?', answer: 'De obicei, vedem clar direcția câștigătoare și primele rezultate în primele 30 de zile. Poate suna mult mai rapid decât la alte agenții, dar sistemul nostru se bazează pe lansarea rapidă de teste. Lăsăm datele să ne arate ce funcționează din prima lună.' },
  { question: 'Ce se întâmplă dacă nu obținem rezultate?', answer: 'Suntem foarte atenți cu cine alegem să colaborăm, tocmai pentru că vrem parteneriate unde chiar putem ajuta. Dacă începem să lucrăm și vedem din date că nu îți putem scala afacerea, te anunțăm imediat și oprim colaborarea. Nu te ținem blocat într-un contract ca să plătești bani degeaba.' },
  { question: 'Cât timp și efort trebuie să investesc din partea mea?', answer: 'Efortul tău este minim, pentru că de asta angajezi o echipă de profesioniști. La început, avem nevoie de o singură discuție pentru a înțelege afacerea, clienții și obiectivele tale. După aceea, noi preluăm totul: de la scrierea textelor la producția video și testare. Vom avea nevoie doar de un scurt acord din partea ta pe direcția aleasă, iar apoi noi facem toată treaba.' },
  { question: 'Care sunt avantajele reclamelor video?', answer: 'Opresc scroll-ul: Atrag imediat atenția asupra produsului tău.\n\nCreează încredere: Construiesc o conexiune directă și umană cu viitorul client.\n\nClaritate: Explică simplu și rapid chiar și cele mai complexe produse sau oferte.\n\nImpact vizual: Rămân în memoria oamenilor mult mai bine decât un text sau o simplă poză.\n\nEficiență: Video-ul acționează ca cel mai bun agent al tău de vânzări, disponibil 24/7.' },
];

// ===== FOOTER =====
export const FOOTER = {
  links: [
    { label: 'Testimoniale', href: '#testimonials' },
    { label: 'Portofoliu', href: '#portfolio' },
    { label: 'Rezultate', href: '#results' },
    { label: 'Workflow', href: '#workflow' },
    { label: 'Studii de caz', href: '#case-studies' },
    { label: 'Faq', href: '#faq' },
  ],
  copyright: '\u00a9 2026 GlomaPro. All rights reserved.',
  bottomLinks: [{ label: 'Termeni și condiții', href: '/termeni' }],
} as const;
