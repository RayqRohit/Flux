export interface SlideItem {
  src: string;
  alt: string;
  title: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  price: string;
  description: string;
  ctaHref: string;
  details: string[];
}

export interface ProductItem {
  id: string;
  title: string;
  href: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface TechStackItem {
  id: string;
  name: string;
  description: string;
  href: string;
  icon: string;
}

export const PROFILE = {
  name: "Aiden Wolfe",
  tagline: "Designer, Creator, Tea Lover",
  bioPrompt: "Click to see my Bio",
  availability: "Available for Work",
  email: "hey@framerit.com",
  avatar: "/images/QW9nNrt7HkuAzDsrOs7jf8jNHy417f5.png",
  headlinePrimary: "Building Websites for 10+ Years.",
  headlineSecondary: "Enabling Success for Businesses Worldwide.",
  description:
    "I am Aiden Wolfe, a Web Designer with over 10 years of experience crafting digital solutions that empower businesses globally. Specializing in user-centric design and strategic optimization. My commitment to excellence has earned me a reputation as a trusted partner in the online business community.",
  bio: [
    "Hey! I'm Aiden Wolfe, an independent web designer and Framer creator with over a decade of experience helping startups, SaaS teams, and founders launch high-converting digital products.",
    "My work focuses on clean visual hierarchy, fast turnaround, thoughtful micro-interactions, and scalable component systems that feel effortless to maintain.",
    "When I'm not pushing pixels in Figma or building templates in Framer, you'll usually find me brewing a cup of tea or exploring new productivity tools.",
  ],
  experience: [
    { period: "2022 - now", role: "Head of Design at Google" },
    { period: "2019 - 2022", role: "Head of Design at Microsoft" },
    { period: "2016 - 2019", role: "Sr. Web Designer Shopify" },
    { period: "2014 - 2016", role: "Jr. Web Designer Acme Inc" },
  ],
  education: [
    { period: "2016 - 2019", degree: "Graphic Design from Stanford" },
    { period: "2009 - 2013", degree: "Web Design from Harvard" },
  ],
  social: {
    twitter: "https://twitter.com/samar_jamil7",
    linkedin: "https://twitter.com/samar_jamil7",
    dribbble: "https://twitter.com/samar_jamil7",
  },
  getFluxUrl:
    "https://framerit.lemonsqueezy.com/buy/1c193a0c-bcd5-4afe-9984-dd511ba41a2e",
};

export const LATEST_WORK_SLIDES: SlideItem[] = [
  {
    src: "/images/3OdienqZZvCsPDnoz9TvTTV3yE5cdb.jpg",
    alt: "Recent Website Project 1",
    title: "Portfolio Showcase 01",
  },
  {
    src: "/images/9wKpHKP6GEyr175Kqt41hBKKY5cdb.jpg",
    alt: "Recent Website Project 2",
    title: "Portfolio Showcase 02",
  },
  {
    src: "/images/KxmdOXjJIpxAsHLJB5HJbiylni45cdb.jpg",
    alt: "Recent Website Project 3",
    title: "Portfolio Showcase 03",
  },
  {
    src: "/images/9FJ7oMCFSIERhkI0SrNoUNXA0da3c.jpg",
    alt: "Recent Website Project 4",
    title: "Portfolio Showcase 04",
  },
];

export const VENTURE = {
  name: "FramerIt",
  logo: "/images/ZGBgTkEDOHidltyie5i8zSLQ3ac1.png",
  description:
    "A curated collection of elegant & practical Framer Templates designed with care & passion.",
  ctaLabel: "Browser Framer Templates",
  href: "https://framerit.com/",
  tickerImages: [
    "/images/9wKpHKP6GEyr175Kqt41hBKKYa03f.jpg",
    "/images/9FJ7oMCFSIERhkI0SrNoUNXA09011.jpg",
    "/images/3OdienqZZvCsPDnoz9TvTTV3yEa03f.jpg",
    "/images/KxmdOXjJIpxAsHLJB5HJbiylni4a03f.jpg",
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "landing-page",
    title: "Framer Landing Page Design",
    price: "From $1999",
    description:
      "Need a stunning landing page designed in Framer? I'm here to help you bring any idea to life with a professionally designed landing page in Framer.",
    ctaHref: "https://calendly.com/",
    details: [
      "Custom responsive design tailored to your brand identity",
      "Built natively in Framer with smooth scroll & hover animations",
      "SEO-ready structure, meta tags & performance optimization",
      "Typical turnaround: 7–10 business days with async updates",
    ],
  },
  {
    id: "full-website",
    title: "Full Framer Website Design",
    price: "From $4999",
    description:
      "As a Framer Expert & Top Creator, I've successfully brought complex, multi-page websites to life. Let's collaborate and create something amazing together!",
    ctaHref: "https://calendly.com/",
    details: [
      "Multi-page marketing website with CMS collections & blog",
      "Reusable design system & component library inside Framer",
      "Interactive prototypes, custom micro-interactions & forms",
      "Post-launch handoff video guide & 30 days of priority support",
    ],
  },
];

export const POPULAR_PRODUCTS: ProductItem[] = [
  {
    id: "product-1",
    title: "Flux Template",
    href: "https://framerit.lemonsqueezy.com/buy/57f70392-9044-4159-ba8c-f7f062d7ca2b",
    image: "/images/VYDRFJ0QQJjnbgnYSYhtPKGw5512.png",
  },
  {
    id: "product-2",
    title: "Framer Template 2",
    href: "https://framerit.lemonsqueezy.com/buy/c289bc68-3721-40f3-b968-7ddcf59bd5ce",
    image: "/images/x4V3AomDQoeEdTAfQU7HN2NSyVA5512.png",
  },
  {
    id: "product-3",
    title: "Framer Template 3",
    href: "https://framerit.lemonsqueezy.com/buy/be7f744a-b6d1-4a8d-945b-9683067448d8",
    image: "/images/tzds6dKrvoSmo0Mh3p3WKbfFjs5512.png",
  },
  {
    id: "product-4",
    title: "Framer Template 4",
    href: "https://framerit.lemonsqueezy.com/buy/dfccb657-71f1-42f1-aacf-9250c44e41f2",
    image: "/images/mdQXrdXNRlSX6x6Jl9Syx439w5512.png",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "alexander-grooves",
    name: "Alexander Grooves",
    role: "CEO at Framer",
    avatar: "/images/Et22fmmLri30Deb9d4wxyZ2pvw.png",
    quote:
      "The Flux Template is a revelation for my portfolio. Its sleek design and user-friendly interface make showcasing my projects a joy. It strikes the perfect balance between elegance and functionality, truly elevating my work to the next level.",
    rating: 5,
  },
  {
    id: "sophia-patel",
    name: "Sophia Patel",
    role: "CEO at Luminary Labs",
    avatar: "/images/6vqryr0BhDqsIEYWnYkcHZDLKA17f5.jpg",
    quote:
      "Flux Template exceeded my expectations at every turn. Its minimalist yet striking aesthetic gave my projects the spotlight they deserved. Clients have responded positively to the professional look it lends to my portfolio.",
    rating: 5,
  },
  {
    id: "elena-rostova",
    name: "Elena Rostova",
    role: "Product Lead at Cloudline",
    avatar: "/images/ciRIh1vUOKyFGLPEkLgPKwCvbVU17f5.png",
    quote:
      "Every single detail—from typography rhythm to subtle hover states—felt intentional and deeply refined. Our marketing team can now ship new landing pages in minutes without touching code, keeping our whole brand sharp and consistent.",
    rating: 5,
  },
  {
    id: "daniel-cho",
    name: "Daniel Cho",
    role: "Indie Maker & Designer",
    avatar: "/images/nH8UngonHGpnGKkd9wKaWu20qk817f5.jpg",
    quote:
      "Cleanest minimal portfolio template I have ever used for my work. It puts every project front and center while still giving visitors thoughtful interactive touches that make browsing effortless, memorable, and genuinely fun to explore.",
    rating: 5,
  },
];

export const TECH_STACK: TechStackItem[] = [
  {
    id: "framer",
    name: "Framer",
    description: "Website Builder",
    href: "https://framer.com/?via=samar_jamil7",
    icon: "/images/8xBNF59nQo57P65GTrqevvAgSuU331e.png",
  },
  {
    id: "arc",
    name: "Arc",
    description: "Chrome Alternative",
    href: "https://arc.net/",
    icon: "/images/cnIhGBdIRbsNtvobgBgrLGfsA20cf.png",
  },
  {
    id: "superhuman",
    name: "Superhuman",
    description: "Email Client",
    href: "https://superhuman.com/refer/jrly3ujy",
    icon: "/images/uJQmPTW19r3O2h6qb0jmf54V44820cf.png",
  },
  {
    id: "raycast",
    name: "Raycast",
    description: "A Better Spotlight",
    href: "https://www.raycast.com/",
    icon: "/images/XCHefBercjvLnqvESV4cA6ippzY3f11.png",
  },
  {
    id: "figma",
    name: "Figma",
    description: "Design tool",
    href: "https://figma.com/",
    icon: "/images/SxqARaVBDQVq1ca9OzuXA3dRAj095a5.png",
  },
  {
    id: "lemonsqueezy",
    name: "LemonSqueezy",
    description: "Accept Payments",
    href: "https://www.lemonsqueezy.com/",
    icon: "/images/xGE4SaqoFrKDMaExzySnXHhn3HU2774.png",
  },
];

export const CTA_DATA = {
  title: "Let's Work Together?",
  description:
    "Now that you've come this far, let's work together on your next website?",
  buttonLabel: "Get In Touch",
  previewImage: "/images/9wKpHKP6GEyr175Kqt41hBKKY17f5.jpg",
};
