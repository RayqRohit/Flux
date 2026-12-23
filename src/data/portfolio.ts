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
  name: "Marcus Vance",
  tagline: "AI Engineer, SaaS Builder, Problem Solver",
  bioPrompt: "Click to see my Bio",
  availability: "Available for Work",
  email: "hello@marcusvance.ai",
  avatar: "/images/site/avatar-marcus.webp",
  headlinePrimary: "Automating Workflows with AI.",
  headlineSecondary: "Helping Teams Scale 10x Faster.",
  description:
    "I am Marcus Vance, an AI Automation & SaaS Consultant helping startups and founders eliminate manual work with custom AI agents, smart workflows, and production-ready web apps. From internal ops copilots to full-stack SaaS products, I design and ship systems that drive measurable ROI.",
  bio: [
    "Hey! I'm Marcus Vance, an AI automation engineer and full-stack SaaS builder focused on turning repetitive business operations into reliable, self-running software.",
    "I partner with founders, agencies, and lean product teams to audit bottlenecks, deploy custom LLM agents, connect CRMs and databases, and launch sleek Next.js web applications built to scale.",
    "My obsession is simplicity: clean interfaces, dependable automations with human-in-the-loop guardrails, and rapid execution that delivers real ROI in weeks instead of quarters.",
  ],
  experience: [
    { period: "2024 - now", role: "Independent AI & SaaS Consultant" },
    { period: "2022 - 2024", role: "Lead Full-Stack Engineer at FlowLabs" },
    { period: "2020 - 2022", role: "Software Engineer at CloudScale" },
    { period: "2019 - 2020", role: "Frontend Developer at PixelForge" },
  ],
  education: [
    { period: "2016 - 2020", degree: "B.Tech in Computer Science" },
    { period: "2023", degree: "Applied LLM & Agent Systems" },
  ],
  social: {
    twitter: "https://x.com/",
    linkedin: "https://linkedin.com/",
    dribbble: "https://github.com/",
  },
  getFluxUrl: "https://cal.com/",
};

export const LATEST_WORK_SLIDES: SlideItem[] = [
  {
    src: "/images/site/work-supportbot.webp",
    alt: "AI Support & Knowledge Base Agent Dashboard",
    title: "SupportBot AI Cockpit",
  },
  {
    src: "/images/site/work-flowstack.webp",
    alt: "Multi-Step AI Workflow Automation Builder",
    title: "FlowStack Agent Builder",
  },
  {
    src: "/images/site/work-metricpulse.webp",
    alt: "SaaS Revenue & AI Analytics Platform",
    title: "MetricPulse AI",
  },
  {
    src: "/images/site/work-leadpilot.webp",
    alt: "Autonomous Lead Gen & Outreach Copilot",
    title: "LeadPilot Copilot",
  },
];

export const VENTURE = {
  name: "FlowStack AI",
  logo: "/images/site/flowstack-logo.webp",
  description:
    "A curated suite of plug-and-play AI agents & SaaS automation blueprints built for modern teams.",
  ctaLabel: "Explore FlowStack AI",
  href: "https://cal.com/",
  tickerImages: [
    "/images/site/work-flowstack.webp",
    "/images/site/work-leadpilot.webp",
    "/images/site/work-supportbot.webp",
    "/images/site/work-metricpulse.webp",
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-workflow-audit",
    title: "AI Workflow Audit & Setup",
    price: "From $2,499",
    description:
      "Need to save 20+ hours a week across support, sales, or ops? I map your bottlenecks and deploy reliable AI agents connected directly to your existing stack.",
    ctaHref: "https://cal.com/",
    details: [
      "Full automation audit & high-ROI workflow roadmap",
      "Custom n8n, API & LLM agent integrations with Slack, CRM & email",
      "Human-in-the-loop approvals, error handling & monitoring",
      "Typical turnaround: 10–14 business days with team handoff",
    ],
  },
  {
    id: "custom-ai-saas",
    title: "Custom AI SaaS Development",
    price: "From $6,999",
    description:
      "From idea to launch-ready product. I architect, design, and build fast Next.js AI applications complete with RAG pipelines, auth, billing, and deployment.",
    ctaHref: "https://cal.com/",
    details: [
      "End-to-end Next.js, TypeScript & Supabase full-stack build",
      "Production LLM orchestration, streaming UI & vector search (RAG)",
      "Stripe subscriptions, team workspaces & usage-based metering",
      "Clean documentation, Vercel deployment & 30 days of support",
    ],
  },
];

export const POPULAR_PRODUCTS: ProductItem[] = [
  {
    id: "product-1",
    title: "SupportBot Starter",
    href: "https://cal.com/",
    image: "/images/site/product-supportbot.webp",
  },
  {
    id: "product-2",
    title: "LeadPilot Pro",
    href: "https://cal.com/",
    image: "/images/site/product-leadpilot.webp",
  },
  {
    id: "product-3",
    title: "SaaSKit AI",
    href: "https://cal.com/",
    image: "/images/site/product-saaskit.webp",
  },
  {
    id: "product-4",
    title: "OpsFlow Templates",
    href: "https://cal.com/",
    image: "/images/site/product-opsflow.webp",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "david-chen",
    name: "David Chen",
    role: "Founder at Northstar Ops",
    avatar: "/images/site/client-david.webp",
    quote:
      "Marcus automated our entire client onboarding and support triage in under two weeks. We cut manual response times by over 70% while keeping the customer experience sharp, personal, and genuinely reliable at scale.",
    rating: 5,
  },
  {
    id: "sophia-patel",
    name: "Sophia Patel",
    role: "COO at Luminary Labs",
    avatar: "/images/site/client-sophia.webp",
    quote:
      "Our team was drowning in spreadsheets and follow-up emails every single morning. The custom AI workflows Marcus shipped paid for themselves in the very first month and completely changed how fast we operate today.",
    rating: 5,
  },
  {
    id: "elena-rostova",
    name: "Elena Rostova",
    role: "Product Lead at Cloudline",
    avatar: "/images/site/client-elena.webp",
    quote:
      "Rarely do you find someone who thinks deeply about both clean UI and rock-solid backend architecture. Marcus took our rough AI SaaS prototype and turned it into a fast, paying product our enterprise customers love.",
    rating: 5,
  },
  {
    id: "priya-sharma",
    name: "Priya Sharma",
    role: "Co-founder at RelayHQ",
    avatar: "/images/site/client-priya.webp",
    quote:
      "From the initial workflow audit to final Vercel launch, communication was effortless and crystal clear. Every agent works predictably with proper guardrails, giving our lean startup the output of a much bigger team.",
    rating: 5,
  },
];

export const TECH_STACK: TechStackItem[] = [
  {
    id: "nextjs",
    name: "Next.js",
    description: "Web Framework",
    href: "https://nextjs.org/",
    icon: "",
  },
  {
    id: "openai",
    name: "OpenAI",
    description: "LLM & Agents",
    href: "https://openai.com/",
    icon: "",
  },
  {
    id: "n8n",
    name: "n8n",
    description: "AI Automations",
    href: "https://n8n.io/",
    icon: "",
  },
  {
    id: "supabase",
    name: "Supabase",
    description: "Postgres & Vector",
    href: "https://supabase.com/",
    icon: "",
  },
  {
    id: "stripe",
    name: "Stripe",
    description: "SaaS Billing",
    href: "https://stripe.com/",
    icon: "",
  },
  {
    id: "vercel",
    name: "Vercel",
    description: "Cloud Hosting",
    href: "https://vercel.com/",
    icon: "",
  },
];

export const CTA_DATA = {
  title: "Ready to Automate?",
  description:
    "Now that you've come this far, let's build your next AI workflow or SaaS together.",
  buttonLabel: "Get In Touch",
  previewImage: "/images/site/work-flowstack.webp",
};
