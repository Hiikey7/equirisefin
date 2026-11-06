/**
 * EquiRise flagship platforms, programmes, publications and announcements.
 *
 * HOW TO UPDATE CONTENT
 * ---------------------
 * Everything on the Her Contribution, Global Women Leadership Summit, Our Initiatives
 * and Insights & Publications pages is driven by the lists in this file.
 *  - To add a photo: copy the image into /public/<folder>/ and add an entry to the list.
 *  - To add a publication: copy the PDF into /public/publications/ and add an entry.
 *  - Items marked `placeholder: true` render as "to be announced" cards. Replace them
 *    with real details (and remove the flag) when information is confirmed.
 */

/* ------------------------------------------------------------------ */
/* Shared types                                                        */
/* ------------------------------------------------------------------ */

export type GalleryPhoto = {
  /** Full-size image shown in the lightbox, e.g. "/gwls2026/opening-01.jpg". */
  src: string;
  /** Optional smaller version for the grid (≈800px wide). Falls back to `src`. */
  thumb?: string;
  alt: string;
  caption?: string;
  category: string;
};

export type Person = { name: string; role: string; image?: string; placeholder?: boolean };

/* ------------------------------------------------------------------ */
/* HER CONTRIBUTION                                                    */
/* ------------------------------------------------------------------ */

export const herContribution = {
  name: "Her Contribution",
  tagline: "Recognising Women's Impact. Advancing Women's Influence.",
  period: "Annually · International Women's Day period, March",
  nextEdition: "March 2027 — dates and venue to be announced",
  cardImage: "/iwd2026/1000991141.jpg",
  heroImage: "/iwd2026/1000991143.jpg",
  /** Section photographs — from EquiRise’s International Women’s Day 2026 convening. */
  images: {
    forum: "/iwd2026/6.jpeg",
    gala: "/iwd2026/1000991144.jpg",
    awards: "/iwd2026/1000991141.jpg",
  },
  intro:
    "Her Contribution is a national platform by EquiRise Development Consulting Limited that recognises, documents and celebrates women's contribution to Kenya's development and transformation.",
  introLong:
    "Held annually during the International Women's Day period in March, Her Contribution goes beyond conventional celebrations. It brings together leaders, institutions and communities to honour what women have built — in business, public service, science, education, health, innovation, culture and community life — and to make that contribution visible, documented and influential.",

  forum: {
    title: "Women Contribution Forum",
    time: "9:00 AM – approx. 2:00–3:00 PM",
    summary:
      "A focused, high-level conference bringing together carefully selected speakers, moderators, institutional leaders and stakeholders for meaningful conversations and networking.",
    programme: [
      "Opening address and keynote conversation",
      "Women shaping business, industry and the economy",
      "Women in public service, governance and institutions",
      "Women advancing science, education, health and innovation",
      "Women transforming communities and culture",
      "Networking lunch and closing",
    ],
  },

  gala: {
    title: "Excellence Gala",
    time: "7:00 PM – approx. 9:30 PM",
    summary:
      "A prestigious evening of recognition, fine dining, special tributes and celebration.",
    programme: [
      "Red carpet and VIP recognition",
      "Welcome and opening performance",
      "Formal dinner",
      "Women Excellence Awards",
      "Special Lifetime and Institutional Tributes",
      "Entertainment and celebration",
      "Photography and closing",
    ],
  },

  index: {
    title: "Women Contribution Index",
    summary:
      "A dedicated initiative that documents, recognises and showcases women's contributions across the sectors that drive Kenya's development.",
    sectors: [
      "Business",
      "Public Service",
      "Governance",
      "Science",
      "Education",
      "Health",
      "Innovation",
      "Culture",
      "Community Development",
    ],
  },

  awards: {
    title: "Women Excellence Awards",
    summary:
      "The awards recognise outstanding women whose leadership, achievements and contributions are advancing Kenya's development — alongside special lifetime achievements and institutional contributions.",
    /** Replace with confirmed categories when announced. */
    categories: [
      { name: "Award categories", note: "To be announced", placeholder: true },
    ] as { name: string; note?: string; placeholder?: boolean }[],
    special: ["Lifetime Achievement Tribute", "Institutional Contribution Tribute"],
  },

  /** Programme announcements — newest first. */
  announcements: [
    {
      date: "March 2027",
      title: "Her Contribution 2027",
      body: "Programme, venue, nominations and registration details will be published here.",
      placeholder: true,
    },
  ] as { date: string; title: string; body: string; url?: string; placeholder?: boolean }[],

  /**
   * Gallery — currently photographs from EquiRise’s International Women’s Day 2026 convening,
   * the forerunner of Her Contribution. Add Her Contribution edition photos here as they happen.
   */
  gallery: [
    { src: "/iwd2026/1000991144.jpg", alt: "Women leaders at the IWD 2026 convening", category: "IWD 2026" },
    { src: "/iwd2026/6.jpeg", alt: "Keynote address", category: "IWD 2026" },
    { src: "/iwd2026/1000991141.jpg", alt: "Guests greeting at the convening", category: "IWD 2026" },
    { src: "/iwd2026/1000991143.jpg", alt: "Delegates seated in the hall", category: "IWD 2026" },
    { src: "/iwd2026/1000991140.jpg", alt: "Guest at the partner photo wall", category: "IWD 2026" },
    { src: "/iwd2026/3.jpeg", alt: "IWD 2026 convening", category: "IWD 2026" },
    { src: "/iwd2026/4.jpeg", alt: "IWD 2026 convening", category: "IWD 2026" },
    { src: "/iwd2026/5.jpeg", alt: "IWD 2026 convening", category: "IWD 2026" },
  ] as GalleryPhoto[],
};

/* ------------------------------------------------------------------ */
/* GLOBAL WOMEN LEADERSHIP SUMMIT                                      */
/* ------------------------------------------------------------------ */

export const gwls = {
  name: "Global Women Leadership Summit",
  short: "GWLS",
  theme: ["Lead.", "Innovate.", "Transform."],
  website: "https://www.theglobalwomenleadershipsummit.com/",
  /**
   * Cover image for the GWLS flagship card (homepage + Our Initiatives).
   * Resized from /public/global.jpg (6720×4480 original) — the browser picks the best size.
   */
  cardImage: "/global-1280.jpg" as string | undefined,
  cardImageSrcSet: "/global-800.jpg 800w, /global-1280.jpg 1280w, /global-1920.jpg 1920w" as string | undefined,
  // Text below is taken from the official Summit website (theglobalwomenleadershipsummit.com).
  intro:
    "A premier international platform equipping women with the knowledge, networks, opportunities and partnerships to create measurable impact across Africa and beyond.",
  background: [
    "The Global Women Leadership Summit (GWLS) is a premier international leadership platform dedicated to advancing women's leadership, promoting innovation, and fostering strategic partnerships that create lasting impact.",
    "Held annually, the Summit brings together distinguished leaders from government, the private sector, development organizations, academia, diplomatic missions, financial institutions, civil society, and entrepreneurship to engage in meaningful dialogue, share knowledge, and explore practical solutions to today's leadership and development challenges.",
  ],
  vision:
    "To become a leading international platform for advancing women's leadership, strengthening institutions, fostering innovation, and creating sustainable opportunities that transform organizations, communities, and nations.",
  mission:
    "To equip, connect, and inspire women leaders through transformational learning, strategic partnerships, innovation, mentorship, and policy dialogue, empowering them to lead with purpose and drive measurable social and economic impact.",
  /** "What delegates gain" — from the official site's Why Attend section. */
  objectives: [
    "World-class leadership insights from renowned leaders and industry experts",
    "Strategic networking with influential leaders, decision-makers, and changemakers",
    "Business, investment, and funding opportunities to accelerate growth and innovation",
    "Executive mentorship and leadership coaching from experienced professionals",
    "High-level policy dialogue shaping the future of leadership and development",
    "A lifelong network of leaders committed to collaboration, excellence, and positive impact",
  ],
  coreValues: ["Excellence", "Integrity", "Collaboration", "Inclusion", "Innovation", "Transformational Leadership"],
  chairperson: {
    name: "Mary Gloria Awinja",
    role: "Chairperson, Global Women Leadership Summit 2026",
    image: "/team/gloria.png",
    message:
      "Africa stands at a defining moment in its development journey. The Summit is about determining where we go next and ensuring that women are at the table, in the room, and at the forefront of shaping that future.",
  },
  delegates: "400+",
  focusAreas: [
    { t: "Women's Leadership, Governance & Influence", d: "Women leading, deciding and shaping the future across government, business, and communities." },
    { t: "Economic Empowerment, Entrepreneurship & Financial Inclusion", d: "From economic participation to financial inclusion and enterprise growth." },
    { t: "Technology, Innovation & Digital Transformation", d: "Shaping smarter, more connected and inclusive futures through technology and innovation." },
    { t: "Health & Wellbeing", d: "Promoting physical, mental, and reproductive health for thriving individuals and stronger communities." },
    { t: "Education, Skills & Human Capital Development", d: "Equipping women and girls with the skills, knowledge, and opportunities to excel." },
    { t: "Women's Rights, Justice & Social Change", d: "Advancing equality, justice, and freedom while building societies where every woman can thrive." },
    { t: "Climate Action & Sustainable Development", d: "Driving climate resilience and sustainable solutions for people and the planet." },
    { t: "Peace, Security & Global Cooperation", d: "Advancing peace, security, diplomacy, and cooperation across communities and nations." },
  ],
  /** Pages on the official Summit website. */
  links: [
    { label: "About the Summit", url: "https://www.theglobalwomenleadershipsummit.com/about" },
    { label: "Awards & Wall of Fame", url: "https://www.theglobalwomenleadershipsummit.com/awards" },
    { label: "Partner with GWLS", url: "https://www.theglobalwomenleadershipsummit.com/partner-with-us" },
    { label: "Apply to speak", url: "https://www.theglobalwomenleadershipsummit.com/apply-to-speak" },
    { label: "Highlights & media", url: "https://www.theglobalwomenleadershipsummit.com/highlights" },
  ],

  editions: [
    {
      year: "2026",
      label: "Inaugural Edition",
      dates: "29–30 October 2026",
      venue: "Glee Hotel, Runda, Nairobi, Kenya",
      status: "completed" as const,
    },
    {
      year: "2027",
      label: "Second Edition",
      dates: "Dates to be announced",
      venue: "Venue to be announced",
      status: "upcoming" as const,
    },
  ],

  /** Replace placeholders with confirmed speakers (photos go in /public/gwls2026/speakers/). */
  speakers: [
    { name: "Speaker profiles", role: "To be published", placeholder: true },
  ] as Person[],

  /** Participating institutions & strategic partners — names or logo paths. */
  institutions: [] as { name: string; logo?: string; url?: string }[],
  partners: [] as { name: string; logo?: string; url?: string }[],
};

/**
 * GWLS 2026 – INAUGURAL SUMMIT GALLERY
 *
 * Upload photos to /public/gwls2026/ (optionally a smaller copy in /public/gwls2026/thumbs/)
 * and add one line per photo below. Categories must match one of `gwls2026GalleryCategories`.
 * Recommended export: JPEG or WebP, 2000px on the long edge, quality ~80 (≈300–500 KB);
 * thumbnails 800px wide (≈80–150 KB).
 *
 * Example:
 *   { src: "/gwls2026/opening-01.jpg", thumb: "/gwls2026/thumbs/opening-01.jpg",
 *     alt: "Keynote address at the official opening", category: "Opening & Keynotes" },
 */
export const gwls2026GalleryCategories = [
  "Opening & Keynotes",
  "Government & Distinguished Guests",
  "Speakers & Panellists",
  "Sessions & Discussions",
  "Women Leaders & Delegates",
  "Networking & Engagements",
  "Exhibition & Partners",
  "Excellence & Recognition",
  "Group Photographs",
  "Summit Atmosphere",
] as const;

export const gwls2026Gallery: GalleryPhoto[] = [];

/* ------------------------------------------------------------------ */
/* INITIATIVES & ANNOUNCEMENTS                                         */
/* ------------------------------------------------------------------ */

/** Short forward-looking notices shown on "Our Initiatives" and the homepage. */
export const announcements: {
  date: string;
  title: string;
  body: string;
  href?: string;
  platform?: "her-contribution" | "gwls";
}[] = [
  {
    date: "March 2027",
    title: "Her Contribution 2027",
    body: "The Women Contribution Forum and Excellence Gala return during the International Women's Day period. Details to be announced.",
    href: "/her-contribution",
    platform: "her-contribution",
  },
  {
    date: "2027",
    title: "Global Women Leadership Summit 2027",
    body: "Following the inaugural 2026 Summit, the second edition will be announced here.",
    href: "/global-women-leadership-summit",
    platform: "gwls",
  },
];

/** Institutional engagements that do not have their own event page. */
export const engagements = [
  {
    title: "Global NGO Stakeholders Summit 2026",
    body: "EquiRise participated alongside government and civil society stakeholders.",
    image: "/global/1.jpeg",
    href: "/gallery",
  },
  {
    title: "UN Women engagement",
    body: "Institutional engagement on women's leadership and gender equality.",
    image: "/un/1.jpeg",
    href: "/gallery",
  },
];

/* ------------------------------------------------------------------ */
/* INSIGHTS & PUBLICATIONS                                             */
/* ------------------------------------------------------------------ */

export const publicationCategories = [
  "Research & Policy Briefs",
  "Reports & Publications",
  "Summit Reports",
  "Women Contribution Index",
  "Articles & Thought Leadership",
  "Institutional Perspectives",
] as const;

export type PublicationCategory = (typeof publicationCategories)[number];

export type Publication = {
  title: string;
  category: PublicationCategory;
  date?: string;
  summary: string;
  /** Link to a PDF in /public/publications/ or an external URL. Omit if not yet published. */
  url?: string;
  /** e.g. "PDF", "Article" */
  format?: string;
  forthcoming?: boolean;
};

export const publications: Publication[] = [
  {
    title: "EquiRise Development Consulting — Company Profile",
    category: "Reports & Publications",
    summary:
      "Our institutional profile: who we are, our services, methodology and the sectors we serve.",
    url: "/equirise company profile.pdf",
    format: "PDF",
  },
  {
    title: "Global Women Leadership Summit 2026 — Summit Report",
    category: "Summit Reports",
    summary: "Key outcomes, conversations and recommendations from the inaugural Summit.",
    forthcoming: true,
  },
  {
    title: "Women Contribution Index — Inaugural Edition",
    category: "Women Contribution Index",
    summary:
      "Documenting women's contributions across business, public service, science, education, health, innovation, culture and community development.",
    forthcoming: true,
  },
  {
    title: "Culture is a system, not a slogan",
    category: "Articles & Thought Leadership",
    date: "2026-06-18",
    summary: "Why the values on your wall matter less than the incentives in your calendar.",
    forthcoming: true,
  },
  {
    title: "Governance that actually holds",
    category: "Institutional Perspectives",
    date: "2026-05-30",
    summary: "What it takes to move from board papers to real institutional accountability.",
    forthcoming: true,
  },
  {
    title: "Inclusion by design, not decoration",
    category: "Institutional Perspectives",
    date: "2026-05-04",
    summary: "How gender-responsive and inclusive systems reshape programme outcomes.",
    forthcoming: true,
  },
];
