export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  category: string;
  rating: number;
  initials: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  tag: string;
  image: string;
  bioIntro: string;
  bioBody: string;
  isFounder: boolean;
}

export interface ContactInfo {
  phone: string;
  whatsappNumber: string;
  email: string;
  founderEmail: string;
  address: string;
}

export interface SocialLink {
  id: number;
  platform: string;
  handle: string;
  url: string;
}

export interface HeroSlide {
  id: number;
  type: "image" | "video";
  url: string;
  caption: string;
}

export interface ClientLogo {
  id: number;
  name: string;
  sector: string;
  logoUrl: string;
}

export interface IndustryPortfolio {
  id: string;
  title: string;
  categoryTag: string;
  description: string;
  clientCallout: string;
  slideImage: string;
  pageNumber: number;
}

export interface UnmatchedSolution {
  title: string;
  description: string;
}

export const PORTFOLIO_HEADER = {
  company: "AxoylDigital",
  title: "AXOYL MARKETING AND PR AGENCY",
  portfolioTag: "Marketing Portfolio 2026",
  tagline: "Unmatched Marketing Solutions at Axoyl Digital",
  intro:
    "We specialize in providing top-tier services to elevate your online presence and brand identity. Our expertise spans across a variety of areas.",
  phone: "+92 349 2976505",
  email: "axoyldigital@gmail.com",
  instagram: "axoyldigital",
};

// Page 2: Unmatched Marketing Solutions at Axoyl Digital
export const UNMATCHED_SOLUTIONS: UnmatchedSolution[] = [
  {
    title: "Branding & Designing",
    description:
      "We make brands look as good as their ideas. From visual identities to creative designs, we build visuals that stick.",
  },
  {
    title: "Video Editing",
    description:
      "We turn raw footage into scroll-stopping content. Every cut, frame, and transition has a purpose.",
  },
  {
    title: "Paid Ads",
    description:
      "We put your brand in front of the right people. Smarter targeting, better reach, and campaigns built to convert.",
  },
  {
    title: "PR & Influencer Marketing",
    description:
      "We get people talking about your brand. From creator collaborations to strategic PR, we turn visibility into influence.",
  },
  {
    title: "Personal Branding",
    description:
      "Your name deserves its own spotlight. We help you build your digital identity, find your voice, and become a brand people remember.",
  },
  {
    title: "Email Marketing",
    description:
      "We make every inbox interaction count. From engaging campaigns to smart email strategies, we turn subscribers into customers.",
  },
];

// Page 3: WE DEAL IN
export const WE_DEAL_IN = [
  {
    id: "smm",
    title: "SOCIAL MEDIA MANAGEMENT (SMM)",
    primary: true,
    desc: "End-to-end social channel management, content planning, and daily feed growth.",
  },
  {
    id: "content-creation",
    title: "CONTENT CREATION",
    primary: true,
    desc: "Scroll-stopping short-form reels, graphics, and high-retention video assets.",
  },
  {
    id: "campaigns",
    title: "SOCIAL MEDIA CAMPAIGNS",
    primary: true,
    desc: "Targeted viral campaign rollouts engineered for maximum brand resonance.",
  },
  {
    id: "engagement",
    title: "AUDIENCE ENGAGEMENT",
    primary: true,
    desc: "Community nurturing, active comment moderation, and DM conversation flows.",
  },
  {
    id: "influencer",
    title: "INFLUENCER MARKETING",
    primary: false,
    desc: "Onboarding and campaign management with curated creator rosters.",
  },
  {
    id: "analytics",
    title: "ANALYTICS AND REPORTING",
    primary: false,
    desc: "Data-driven before/after performance metrics and strategic monthly reviews.",
  },
  {
    id: "corporate-branding",
    title: "CORPORATE BRANDING",
    primary: false,
    desc: "Cohesive visual identity systems, typography, and brand guideline decks.",
  },
  {
    id: "personal-branding",
    title: "PERSONAL BRANDING",
    primary: false,
    desc: "Executive founder presence and authority building across social channels.",
  },
];

// Pages 5 - 11: Exact Industry Portfolios from PDF
export const INDUSTRY_PORTFOLIOS: IndustryPortfolio[] = [
  {
    id: "restaurants",
    title: "RESTURANTS PORTFOLIO",
    categoryTag: "Hospitality & Dining",
    description:
      "We manage 360 marketing services and PR for restaurants to fill their tables with customers.",
    clientCallout: "Fill tables with customers through 360° marketing & PR",
    slideImage: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_5.png",
    pageNumber: 5,
  },
  {
    id: "events-catering",
    title: "EVENTS AND CATERING",
    categoryTag: "Luxury Events",
    description:
      "We helped Event and catering business to grow their brand through content planning, posting, and engagement-driven SMM. We manages the big names in catering like HESTIA HARLOW.",
    clientCallout: "HESTIA HARLOW (Luxury Event & Catering)",
    slideImage: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_6.png",
    pageNumber: 6,
  },
  {
    id: "it-software",
    title: "IT & SOFTWARE BUSINESS",
    categoryTag: "Tech & SaaS",
    description:
      "We build and support software solutions for businesses, streamlining operations and helping teams work smarter with reliable technology.",
    clientCallout: "Streamlining operations & reliable B2B authority",
    slideImage: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_7.png",
    pageNumber: 7,
  },
  {
    id: "skincare-organic",
    title: "SKINCARE BEAUTY AND ORGANIC BRAND",
    categoryTag: "Beauty & Wellness",
    description:
      "We manage skincare, beauty, and organic brands' content channels end-to-end, creating consistent content and a strong brand presence to boost reach, engagement, and customer loyalty.",
    clientCallout: "ER Organics · End-to-end consistent channel presence",
    slideImage: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_8.png",
    pageNumber: 8,
  },
  {
    id: "service-businesses",
    title: "SERVICE BUSINESSES",
    categoryTag: "Consulting & Travel",
    description:
      "We manage content channels for service-based businesses like travel agencies, consultancy firms, and more, creating impactful content and a cohesive brand image to drive visibility, engagement, and client inquiries.",
    clientCallout: "Driving visibility, engagement, and client inquiries",
    slideImage: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_9.png",
    pageNumber: 9,
  },
  {
    id: "aesthetic-clinics",
    title: "AESTHETIC CLINICS",
    categoryTag: "Medical & Aesthetics",
    description:
      "We specialize in managing social media for aesthetic clinics, creating visually stunning and engaging content that strengthens brand presence. We have worked with brands like AurSkin & Sarivaa Aesthetics.",
    clientCallout: "AurSkin & Sarivaa Aesthetics",
    slideImage: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_10.png",
    pageNumber: 10,
  },
  {
    id: "personal-branding",
    title: "PERSONAL BRANDING IN ACCOUNTS",
    categoryTag: "Founder Authority",
    description:
      "Strategic thought-leadership, personal narrative development, and executive profile management to turn founders and leaders into recognized industry voices.",
    clientCallout: "Executive personal branding & founder authority",
    slideImage: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_11.png",
    pageNumber: 11,
  },
];

// Pages 12 - 15: Influencer Marketing
export const INFLUENCER_SECTION = {
  title: "Influencer Marketing Campaigns We Managed",
  subtitle: "Influencer Onboarding and Account Management",
  description:
    "We handle influencer onboarding and account management, creating tailored strategies to boost engagement. While we've showcased a few here, we have a wider list available upon request.",
  roster: [
    { country: "Pakistan", flag: "🇵🇰", detail: "Influencer Roster Pakistan" },
    { country: "USA", flag: "🇺🇸", detail: "Influencer Roster USA" },
    { country: "UAE", flag: "🇦🇪", detail: "Influencer Roster UAE" },
  ],
  slides: ["https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_12.png", "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_13.png", "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_14.png", "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_15.png"],
};

// Page 16: Engagements & Community Management
export const ENGAGEMENT_SECTION = {
  title: "Engagements and Community Management",
  description:
    "Active DM communication, comment moderation, brand voice alignment, and organic audience nurturing that converts passive viewers into engaged brand champions.",
  slide: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/work/slide_16.png",
};

// Page 17: Exact Reel Metrics from Portfolio
export const REELS_METRICS = [
  { views: "147k views", label: "Skincare & Organic Viral Reel", highlight: "147k views" },
  { views: "144k views", label: "Events & Luxury Catering Reel", highlight: "144k views" },
  { views: "91k views", label: "Culinary & Dining Feature", highlight: "91k views" },
  { views: "23k views", label: "Aesthetic Treatment Reel", highlight: "23k views" },
  { views: "10k views", label: "Brand Story & Authority Video", highlight: "10k views" },
];

// Page 20: Exact Testimonials Word-For-Word from Portfolio
export const EXACT_TESTIMONIALS: Testimonial[] = [
  {
    id: "er-organics",
    quote:
      "Love that and honestly, everything you mentioned shows in your work. You’ve done great for me so far, and I can tell it’s because you’ve built real consistency and positioning behind what you do.",
    author: "Ahmad Irfan",
    role: "Manager",
    company: "ER Organics",
    category: "Manager ER Organics",
    rating: 5,
    initials: "AI",
  },
  {
    id: "hestia-harlow",
    quote:
      "Working with Esha and her agency was smooth and professional. The collaboration felt like a true partnership, with high-quality content delivered on time across all platforms and feedback implemented quickly. A reliable, strategy-driven team to work with.",
    author: "Andrew Shortell",
    role: "CEO",
    company: "Hestia Harlow",
    category: "CEO Hestia Harlow",
    rating: 5,
    initials: "AS",
  },
  {
    id: "serevia-aesthetics",
    quote:
      "Amazing talent, would love to work with her again in the future! Esha really understood the needs of my brand and cared to bring more insights that helped a ton!",
    author: "Maida",
    role: "MD",
    company: "Serevia Aesthetics",
    category: "MD Serevia Aesthetics",
    rating: 5,
    initials: "M",
  },
  {
    id: "kaked-bakery",
    quote:
      "Incredible work! The attention to detail was beyond expectations. Esha really took the time to understand our vision and delivered something that exceeded our goals. Can't wait for the next project together!",
    author: "Sarah",
    role: "Founder",
    company: "Kaked Bakery",
    category: "Founder Kaked Bakery",
    rating: 5,
    initials: "S",
  },
  {
    id: "apex-solutions",
    quote:
      "Absolutely thrilled with the results! Esha's creativity and dedication to my brand were evident in every aspect of her work. She truly listens to the client and brings fresh ideas to the table. Highly recommend working with her!",
    author: "David Lee",
    role: "Founder",
    company: "Apex Solutions",
    category: "Founder of Apex Solutions",
    rating: 5,
    initials: "DL",
  },
  {
    id: "devccelator",
    quote:
      "Axoyl Digital was fantastic to work with. They brought a unique perspective to our project, which made all the difference. Their work is top-notch, and I’m excited to collaborate again in the future.",
    author: "Emily",
    role: "Creative Lead Head",
    company: "Devccelator",
    category: "Creative Lead Head Devccelator",
    rating: 5,
    initials: "E",
  },
];

// Page 22: Exact Team Members from Portfolio
export const EXACT_TEAM: TeamMember[] = [
  {
    id: 1,
    name: "Esha Rafaqat Chatha",
    role: "Founder and Creative Director",
    tag: "Creative Leadership",
    image: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/team/1.png",
    bioIntro:
      "I built Axoyl around one belief: great marketing should bring real business growth to our clients.",
    bioBody:
      "Having worked with businesses across five international markets, I bring more than creative ideas to the table. I bring the vision, strategic thinking, and direction needed to turn ambitious business goals into a strong market presence and measurable growth. My focus is on building an agency that creates meaningful impact, not just good-looking campaigns.",
    isFounder: true,
  },
  {
    id: 2,
    name: "Shahzad Sheikh",
    role: "Design Team Lead",
    tag: "Design & Identity",
    image: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/team/2.png",
    bioIntro:
      "One of Axoyl's longest-standing team members, Shahzad is the person behind bringing creative ideas to life.",
    bioBody:
      "With a strong understanding of visual direction and an eye for detail, he knows what makes a design work. From layouts and dimensions to formats and brand consistency, he makes sure every creative asset is thoughtfully executed and ready to make an impression.",
    isFounder: false,
  },
  {
    id: 3,
    name: "Hammad",
    role: "Business Developer",
    tag: "Business Development",
    image: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/team/3.png",
    bioIntro:
      "Hammad focuses on finding new business opportunities and building relationships that create room for growth.",
    bioBody:
      "From connecting with potential clients to understanding their business needs and introducing the right marketing solutions, he plays an important role in expanding Axoyl's network and building partnerships that go beyond a single project.",
    isFounder: false,
  },
  {
    id: 4,
    name: "Anamta Ismail",
    role: "Social Media Manager",
    tag: "Axoyl Digital",
    image: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/team/4.png",
    bioIntro:
      "Anamta leads Axoyl's social media team, bringing structure, strategy, and consistency to every project.",
    bioBody:
      "From developing content strategies and managing calendars to coordinating the team and maintaining brand standards, she makes sure every platform has a clear purpose. Her focus is on creating content that feels relevant, builds connections, and helps brands grow with intention.",
    isFounder: false,
  },
  {
    id: 5,
    name: "Shayan Saleem",
    role: "Senior Video Editor",
    tag: "Axoyl Digital",
    image: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/team/5.png",
    bioIntro:
      "Shayan leads Axoyl's video editing with a mix of technical expertise and creative vision.",
    bioBody:
      "With strong command over Adobe After Effects, Premiere Pro, and CapCut, he transforms raw footage and creative concepts into polished visual stories. From engaging reels to professional brand videos, he brings ideas to life through editing that captures attention and keeps audiences watching.",
    isFounder: false,
  },
  {
    id: 6,
    name: "Fatima Batool",
    role: "Community Manager",
    tag: "Axoyl Digital",
    image: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/team/6.png",
    bioIntro: "Fatima manages the conversations and connections surrounding our clients' brands.",
    bioBody:
      "From audience interactions and community engagement to maintaining a consistent brand voice, she makes sure every interaction feels genuine and meaningful. Her focus is on building stronger relationships, creating positive brand experiences, and turning followers into an active community.",
    isFounder: false,
  },
  {
    id: 7,
    name: "Bilal Zahid",
    role: "Creative Designer and Editor",
    tag: "Axoyl Digital",
    image: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/team/7.png",
    bioIntro: "Creative visual strategy at Axoyl is brought to life through Bilal's work.",
    bioBody:
      "With strong expertise in Adobe Photoshop, Illustrator, and video editing, he transforms brand ideas into polished graphics and engaging video content. Whether it's building a visual concept or editing a reel, he brings creativity and attention to detail to every project.",
    isFounder: false,
  },
  {
    id: 8,
    name: "Kashaf Maheen",
    role: "Account Manager",
    tag: "Axoyl Digital",
    image: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/team/8.png",
    bioIntro:
      "Kashaf works on building and managing personal brands, helping individuals establish a distinct voice and a credible online presence.",
    bioBody:
      "From brand positioning and content planning to developing strategies that reflect each individual's expertise, she turns ideas and professional experience into recognizable personal brands. Her focus is on creating a presence that feels authentic, consistent, and impactful.",
    isFounder: false,
  },
  {
    id: 9,
    name: "Zulqarnain",
    role: "Email Marketing Manager",
    tag: "Axoyl Digital",
    image: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/team/9.png",
    bioIntro:
      "Zulqarnain handles the strategy behind keeping brands connected with their audiences through email marketing.",
    bioBody:
      "From campaign planning and automation to audience segmentation and lead nurturing, he focuses on delivering the right message to the right people. His approach is all about building stronger customer relationships, keeping audiences engaged, and turning communication into action.",
    isFounder: false,
  },
];

export interface ClientCaseStudy {
  id: string;
  name: string;
  service: string;
  tagline: string;
  description: string;
  images: string[];
  video?: string;
  stat: string;
  category: string;
  location: string;
  deliverables: string[];
  metrics: { label: string; val: string }[];
  clientQuote?: string;
}

export const CLIENT_CASE_STUDIES: ClientCaseStudy[] = [
  {
    id: "hestia-harlow",
    name: "Hestia Harlow",
    service: "Social Media Management",
    tagline: "Luxury tablescapes, seasonal campaigns & chic minimalist aesthetic",
    description:
      "We gave Hestia Harlow a feed that feels like stepping into one of their gatherings: clean, minimal and quietly chic. We planned and ran their full seasonal calendar, from fall and Halloween to Thanksgiving and New Year. Each campaign was built around beautiful tablescapes, intimate events and the small details that make a moment worth sharing. We also handled their event and partner collaborations, so every season felt fresh but still unmistakably theirs.",
    images: [
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/hestia-harlow/hestia-1.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/hestia-harlow/hestia-2.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/hestia-harlow/hestia-3.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/hestia-harlow/hestia-4.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/hestia-harlow/hestia-5.jpeg",
    ],
    stat: "Full Seasonal Calendar",
    category: "Events & Hospitality",
    location: "United States · East Coast",
    deliverables: [
      "Seasonal Campaign Planning",
      "Tablescape Art Direction",
      "Partner Collaborations & PR",
      "Editorial Feed Architecture",
    ],
    metrics: [
      { label: "MARKET", val: "United States" },
      { label: "CADENCE", val: "Seasonal Calendars" },
      { label: "AESTHETIC", val: "Quiet Luxury Chic" },
    ],
    clientQuote:
      "Working with Esha and her agency was smooth and professional. The collaboration felt like a true partnership, with high-quality content delivered on time.",
  },
  {
    id: "loomi-tikka",
    name: "Loomi Tikka",
    service: "Content Creation and Design",
    tagline: "Flavours of Bahrain at Global Village, Dubai",
    description:
      "LoomiTikka brings the flavours of Bahrain to Global Village, Dubai, and we gave it a look worth stopping for. We created everything you see on their feed: the designs, the food content and the visual identity that ties it together. We planned their Instagram and TikTok calendar, made content for their Sikka event, and produced delivery-ready visuals for Deliveroo and Careem. The result is a brand that looks as warm and bold online as the food tastes in person.",
    images: [
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/loomi-tikka/loomi-1.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/loomi-tikka/loomi-2.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/loomi-tikka/loomi-3.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/loomi-tikka/loomi-4.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/loomi-tikka/loomi-5.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/loomi-tikka/loomi-6.png",
    ],
    video: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/loomi-tikka/loomi-video.mp4",
    stat: "Global Village Dubai",
    category: "Food & Beverage",
    location: "Dubai, UAE · Global Village",
    deliverables: [
      "Food Content Production",
      "Deliveroo & Careem Visuals",
      "Sikka Event Coverage",
      "TikTok & Reels Strategy",
    ],
    metrics: [
      { label: "LOCATION", val: "Global Village Dubai" },
      { label: "CHANNELS", val: "IG, TikTok & Delivery" },
      { label: "IMPACT", val: "High Footfall & Orders" },
    ],
  },
  {
    id: "er-organics",
    name: "ER Organics",
    service: "Influencer Marketing & Social Media Management",
    tagline: "Clean skincare campaigns with top tier creators",
    description:
      "ER Organics had clean skincare worth talking about, so we got the right people talking. We ran their full influencer marketing, from picking the creators to planning the campaigns and getting the content live. That included collaborations with well-known names like Aena Khan and Amna Shehzad, alongside a wider group of creators. Alongside the influencer work, we managed their social media end to end, so every campaign had a polished, trustworthy feed to land on.",
    images: [
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/er-organics/er-1.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/er-organics/er-2.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/er-organics/er-3.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/er-organics/er-4.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/er-organics/er-5.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/er-organics/er-6.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/er-organics/er-7.jpeg",
    ],
    stat: "Aena Khan & Top Creators",
    category: "Skincare & Wellness",
    location: "Pakistan · Nationwide",
    deliverables: [
      "Creator Outreach & Management",
      "Celebrity Collabs (Aena Khan)",
      "End-to-End Social Planning",
      "Feed Aesthetic Architecture",
    ],
    metrics: [
      { label: "CREATORS", val: "Aena Khan & Top Roster" },
      { label: "NICHE", val: "Clean Skincare & Organic" },
      { label: "STRATEGY", val: "Influencer PR + SMM" },
    ],
    clientQuote:
      "Everything you mentioned shows in your work. You’ve done great for me so far, and I can tell it’s because you’ve built real consistency.",
  },
  {
    id: "dekco-construction",
    name: "Dekco Construction",
    service: "Social Media and Paid Ads",
    tagline: "Kansas City residential & commercial construction",
    description:
      "Deco is a construction company in Kansas City, and we built their online presence the way they build everything else: solid, clean and made to last. We managed their social media, showing off finished projects, the craft behind them and the team doing the work. We also ran their paid ad campaigns to put Deco in front of the right homeowners and businesses across the city. Want the full results? DM us for the complete case study.",
    images: [
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/dekco/dekco-1.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/dekco/dekco-2.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/dekco/dekco-3.jpeg",
    ],
    stat: "Kansas City Ad Reach",
    category: "Construction & Living",
    location: "Kansas City, USA",
    deliverables: [
      "Targeted Meta Ads Funnels",
      "Craftsmanship Video Spotlights",
      "Homeowner Retargeting",
      "Local Commercial Authority",
    ],
    metrics: [
      { label: "TERRITORY", val: "Kansas City, MO" },
      { label: "AUDIENCE", val: "Homeowners & Commercial" },
      { label: "TACTIC", val: "Paid Ads + Project Stories" },
    ],
  },
  {
    id: "skinsation",
    name: "Skinsation",
    service: "360° Marketing · Creative Direction · Branding · Paid Ads",
    tagline: "Premier aesthetic clinic in Sialkot",
    description:
      "Skinsession is an aesthetic clinic in Sialkot, and we’re the team behind everything people see. We handle their creative direction and branding, and we create and design their content. We also run their social media and paid ads from start to finish, all under one vision. Every post, ad and visual follows the same calm, premium look, so the clinic online feels just like the experience inside it. It’s true 360° marketing: one team, one story.",
    images: [
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/skinsation/skinsation-1.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/skinsation/skinsation-2.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/skinsation/skinsation-3.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/skinsation/skinsation-4.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/skinsation/skinsation-5.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/skinsation/skinsation-6.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/skinsation/skinsation-7.png",
    ],
    video: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/skinsation/skinsation-video.mp4",
    stat: "360° Clinic Presence",
    category: "Aesthetic Clinic",
    location: "Sialkot, Pakistan",
    deliverables: [
      "Calm Luxury Brand Identity",
      "Doctor & Treatment Reels",
      "Compliance-Aware Meta Ads",
      "360° Full Campaign Handling",
    ],
    metrics: [
      { label: "SECTOR", val: "Aesthetic Medicine" },
      { label: "MODEL", val: "Full 360° Growth" },
      { label: "AESTHETIC", val: "Clinical & Calm Luxury" },
    ],
    clientQuote:
      "Every post, ad and visual follows the same calm, premium look, so the clinic online feels just like the experience inside it.",
  },
  {
    id: "flyseeker",
    name: "Flyseeker",
    service: "Branding, Designing, Social Media",
    tagline: "Dubai travel agency with wanderlust-led visuals",
    description:
      "Fly Seekers is a travel agency in Dubai, and we gave them a social presence that makes people want to pack a bag. We shaped their branding, designed their visuals and ran their social media. The feed feels bright, trustworthy and full of wanderlust. Every post was made to do two jobs: show the destination, and make it easy to book with Fly Seekers.",
    images: [
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/flyseeker/flyseeker-3.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/flyseeker/flyseeker-1.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/flyseeker/flyseeker-2.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/flyseeker/flyseeker-4.png",
    ],
    video: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/flyseeker/flyseeker-video.mp4",
    stat: "Dubai Travel Inquiries",
    category: "Travel & Hospitality",
    location: "Dubai, United Arab Emirates",
    deliverables: [
      "Wanderlust Brand System",
      "Destination Reels & Carousels",
      "Direct Booking Inquiries Flow",
      "Ongoing Channel Management",
    ],
    metrics: [
      { label: "HUB", val: "Dubai, UAE" },
      { label: "CONVERSION", val: "Direct Travel Bookings" },
      { label: "CONTENT", val: "Destination Reels & Deals" },
    ],
  },
  {
    id: "toebeansters",
    name: "Toebeansters",
    service: "Character Design & Animation",
    tagline: "Plush toy brand brought to life with social character animation",
    description:
      "TOEBEANSTERS is a plush toy brand, and we helped bring its characters to life. We designed the characters, each with a look and personality of its own, then animated them for social media so they could move, play and win people over on screen. The result is a cast of characters that feels as soft and lovable online as the toys do in your hands.",
    images: [
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/toebeansters/toebeansters-1.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/toebeansters/toebeansters-2.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/toebeansters/toebeansters-3.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/toebeansters/toebeansters-4.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/toebeansters/toebeansters-5.jpeg",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/toebeansters/toebeansters-6.jpeg",
    ],
    stat: "Character Animation",
    category: "Brand Design & Toys",
    location: "Global E-Commerce Brand",
    deliverables: [
      "Original Character Concepts",
      "Short-Form 2D/3D Animation",
      "Social-First Storytelling",
      "Viral Character IP Building",
    ],
    metrics: [
      { label: "PRODUCT", val: "Plush Toys & Merchandise" },
      { label: "FORMAT", val: "Character Animation" },
      { label: "GOAL", val: "Viral Social Attachment" },
    ],
  },
  {
    id: "nsg-group",
    name: "NSG",
    service: "Paid Ads & Ad Creatives",
    tagline: "High-performance scroll-stopping ad creatives for roofing & insurance",
    description:
      "NSG works in roofing and insurance, a field where trust has to come fast. We designed their ad creatives: clear, confident visuals made to stop the scroll and get homeowners to act. Every creative was built for performance, with strong headlines, clean layouts and one simple message per ad, ready for NSG to launch across their campaigns.",
    images: [
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/nsg/nsg-1.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/nsg/nsg-2.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/nsg/nsg-3.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/nsg/nsg-4.png",
      "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/drive/nsg/nsg-5.png",
    ],
    stat: "High-CTR Creatives",
    category: "Performance Ads",
    location: "United States · Multi-State",
    deliverables: [
      "Scroll-Stopping Direct-Response Creatives",
      "High-CTR Visual Hooks",
      "Ad Copy & Message Hierarchy",
      "Multi-Variant Campaign Packs",
    ],
    metrics: [
      { label: "VERTICAL", val: "Roofing & Insurance" },
      { label: "FOCUS", val: "High Scroll-Stop CTR" },
      { label: "FORMAT", val: "Direct Action Ad Sets" },
    ],
  },
];

// Page 23: Contact
export const EXACT_CONTACT = {
  callout: "FEEL FREE TO REACH OUT IF YOU HAVE ANY QUERIES",
  company: "Axoyl Digital",
  agencySubtitle: "Social Media Agency · Marketing · PR",
  instagram: "axoyl.digital",
  instagramPk: "axoyldigital.pk",
  linkedin: "axoyldigital",
  phone: "+923359441111",
  whatsappNumber: "923359441111",
  email: "hello@axoyldigital.com",
  founderEmail: "hello@axoyldigital.com",
  address: "13-D Commercial, Valencia Town, Lahore",
};

export const CONTACT_INFO_FALLBACK: ContactInfo = {
  phone: EXACT_CONTACT.phone,
  whatsappNumber: EXACT_CONTACT.whatsappNumber,
  email: EXACT_CONTACT.email,
  founderEmail: EXACT_CONTACT.founderEmail,
  address: EXACT_CONTACT.address,
};

export const SOCIAL_LINKS_FALLBACK: SocialLink[] = [
  {
    id: 1,
    platform: "instagram",
    handle: EXACT_CONTACT.instagram,
    url: `https://instagram.com/${EXACT_CONTACT.instagram}`,
  },
  {
    id: 2,
    platform: "linkedin",
    handle: EXACT_CONTACT.linkedin,
    url: `https://linkedin.com/company/${EXACT_CONTACT.linkedin}`,
  },
];

export const HERO_SLIDES_FALLBACK: HeroSlide[] = [
  { id: 1, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/dekco-1.jpeg", caption: "Dekco" },
  { id: 2, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/dekco-2.jpeg", caption: "Dekco" },
  { id: 3, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/dekco-3.jpeg", caption: "Dekco" },
  { id: 4, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/er-1.jpeg", caption: "ER Organics" },
  { id: 5, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/er-2.jpeg", caption: "ER Organics" },
  { id: 6, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/er-3.jpeg", caption: "ER Organics" },
  { id: 7, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/er-4.jpeg", caption: "ER Organics" },
  { id: 8, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/er-5.jpeg", caption: "ER Organics" },
  { id: 9, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/er-6.jpeg", caption: "ER Organics" },
  { id: 10, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/er-7.jpeg", caption: "ER Organics" },
  { id: 11, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/flyseeker-1.png", caption: "Flyseeker" },
  { id: 12, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/flyseeker-2.png", caption: "Flyseeker" },
  { id: 13, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/flyseeker-3.png", caption: "Flyseeker" },
  { id: 14, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/flyseeker-4.png", caption: "Flyseeker" },
  { id: 15, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/hestia-1.png", caption: "Hestia" },
  { id: 16, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/hestia-2.png", caption: "Hestia" },
  { id: 17, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/hestia-3.jpeg", caption: "Hestia" },
  { id: 18, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/hestia-4.jpeg", caption: "Hestia" },
  { id: 19, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/hestia-5.jpeg", caption: "Hestia" },
  { id: 20, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/loomi-1.png", caption: "Loomi" },
  { id: 21, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/loomi-2.png", caption: "Loomi" },
  { id: 22, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/loomi-3.png", caption: "Loomi" },
  { id: 23, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/loomi-4.png", caption: "Loomi" },
  { id: 24, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/loomi-5.png", caption: "Loomi" },
  { id: 25, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/loomi-6.png", caption: "Loomi" },
  { id: 26, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/nsg-1.png", caption: "NSG" },
  { id: 27, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/nsg-2.png", caption: "NSG" },
  { id: 28, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/nsg-3.png", caption: "NSG" },
  { id: 29, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/nsg-4.png", caption: "NSG" },
  { id: 30, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/nsg-5.png", caption: "NSG" },
  { id: 31, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/skinsation-1.png", caption: "Skinsation" },
  { id: 32, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/skinsation-2.png", caption: "Skinsation" },
  { id: 33, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/skinsation-3.png", caption: "Skinsation" },
  { id: 34, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/skinsation-4.png", caption: "Skinsation" },
  { id: 35, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/skinsation-5.jpeg", caption: "Skinsation" },
  { id: 36, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/skinsation-6.jpeg", caption: "Skinsation" },
  { id: 37, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/skinsation-7.png", caption: "Skinsation" },
  { id: 38, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/toebeansters-1.png", caption: "Toebeansters" },
  { id: 39, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/toebeansters-2.jpeg", caption: "Toebeansters" },
  { id: 40, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/toebeansters-3.jpeg", caption: "Toebeansters" },
  { id: 41, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/toebeansters-4.jpeg", caption: "Toebeansters" },
  { id: 42, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/toebeansters-5.jpeg", caption: "Toebeansters" },
  { id: 43, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/toebeansters-6.jpeg", caption: "Toebeansters" },
  { id: 44, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/zamzam-1.png", caption: "Zamzam" },
  { id: 45, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/zamzam-2.png", caption: "Zamzam" },
  { id: 46, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/zamzam-3.png", caption: "Zamzam" },
  { id: 47, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/zamzam-4.png", caption: "Zamzam" },
  { id: 48, type: "image", url: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/images/hero-carousel/zamzam-5.png", caption: "Zamzam" },

];

export const CLIENT_LOGOS_FALLBACK: ClientLogo[] = [

  { id: 1, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_5.png", name: "Hestia Harlow", sector: "Luxury Catering (USA)" },
  { id: 2, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_22.png", name: "ER Organics", sector: "Clean Skincare & Beauty" },
  { id: 3, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_14.png", name: "Sarivaa Aesthetics", sector: "Aesthetic Clinic (UK)" },
  { id: 4, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_4.png", name: "Kaked Bakery", sector: "Artisanal Vegan Pastry" },
  { id: 5, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_9.png", name: "Labusa Travel", sector: "Luxury Travel & Tours" },
  { id: 6, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_7.png", name: "Salubrity Organics", sector: "Organic Skincare" },
  { id: 7, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_10.png", name: "Shark Sports", sector: "Combat Sports & Fitness" },
  { id: 8, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_11.png", name: "The Palm Dubai", sector: "Luxury Hospitality" },
  { id: 9, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_21.png", name: "Spogen Athletics", sector: "Activewear & Gear" },
  { id: 10, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_24.png", name: "The London Store UK", sector: "British Fashion Retail" },
  { id: 11, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_16.png", name: "Circle Coffee Co.", sector: "Artisan Coffee Roasters" },
  { id: 12, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_20.png", name: "AurSkin Clinic", sector: "Dermatology & Clinic" },
  { id: 13, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_18.png", name: "Devccelator", sector: "Venture & Tech Lab" },
  { id: 14, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_12.png", name: "G Invokers", sector: "Digital & Gaming" },
  { id: 15, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_13.png", name: "Alphas Aura", sector: "Performance Lifestyle" },
  { id: 16, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_2.png", name: "Alphas Core", sector: "Creator & Apparel" },
  { id: 17, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_1.png", name: "Apex Taurus", sector: "Athletic & Energy" },
  { id: 18, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_3.png", name: "CodeCurly Studio", sector: "Digital Product Lab" },
  { id: 19, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_8.png", name: "er Organics Pure", sector: "Botanical Formulations" },
  { id: 20, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_15.png", name: "Vertex Kinetic", sector: "Creative Production" },
  { id: 21, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_19.png", name: "Salubrity Botanics", sector: "Holistic Skin Health" },
  { id: 22, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_23.png", name: "G-Organics Glow", sector: "Natural Cosmetics" },
  { id: 23, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_25.png", name: "WIM Codex", sector: "Web3 & Entertainment" },
  { id: 24, logoUrl: "https://wfv0qvfw1xqznbso.public.blob.vercel-storage.com/clients/client_6.png", name: "Circle Festive", sector: "Seasonal Retail" },
];

export const AGENCY_INFO = {
  name: "Axoyl Digital",
  shortName: "Axoyl",
  fullName: "Axoyl Digital Social Media Agency & Marketing PR",
  tagline: "Social media that builds brands people buy from.",
  phone: "+923359441111",
  whatsappNumber: "923359441111",
  email: "hello@axoyldigital.com",
  founderEmail: "hello@axoyldigital.com",
  address: "13-D Commercial, Valencia Town, Lahore",
  instagram: "axoyl.digital",
  instagramPk: "axoyldigital.pk",
  linkedin: "axoyldigital",
  locations: ["Pakistan", "United Arab Emirates", "United Kingdom", "United States", "Ireland", "Australia"],
};

export const FAQS = [
  {
    question: "How does Axoyl Digital prioritize Social Media Management vs Marketing?",
    answer:
      "Social Media Management (SMM) is our core primary specialty. We handle end-to-end content planning, posting, engagement-driven SMM, and viral reels production. Our secondary capabilities — corporate branding, influencer campaigns, and performance marketing — amplify that reach.",
  },
  {
    question: "Do you manage international clients outside Pakistan?",
    answer:
      "Yes! As documented in our portfolio, we manage big names in catering like HESTIA HARLOW in the USA, Sarivaa Aesthetics globally, and maintain active influencer rosters across Pakistan, the USA, and the UAE.",
  },
  {
    question: "Which industries do you specialize in?",
    answer:
      "Our portfolio features dedicated tracks in: 1) Restaurants & Culinary, 2) Events and Catering, 3) IT & Software Businesses, 4) Skincare, Beauty & Organic Brands, 5) Service Businesses, 6) Aesthetic Clinics, and 7) Personal Branding.",
  },
  {
    question: "How do you track and verify campaign results?",
    answer:
      "We provide comprehensive Before / After Analytics (as shown on Page 18 of our portfolio), tracking impression spikes, non-follower discoverability, reel view milestones (147k, 144k, 91k views), and direct client inquiries.",
  },
];

