export type ProjectCategory = "All" | "Full-Stack" | "Desktop App" | "SEO & Local" | "Paid Ads";

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  outcome: string;
  stack: string[];
  liveUrl?: string;
  videoUrl?: string;
  videoLabel?: string;
  secondaryVideoUrl?: string;
  secondaryVideoLabel?: string;
  image?: string;
  accent: string;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ClientProject {
  id: string;
  clientName: string;
  industry: string;
  location: string;
  deliverable: string;
  summary: string;
  result: string;
  stack: string[];
  liveUrl?: string;
}

export interface ClientReview {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
}

export const siteConfig = {
  // Change your agency name & domain here anytime
  name: "AS DigitalWeb",
  tagline: "Full-Stack Web Engineering & Performance Growth",
  url: "https://asdigitalweb.pages.dev",
  portfolioUrl: "https://shubhamm-808130.github.io/Portfolio/",
  email: "shubhamkr3006@gmail.com",
  phones: [
    { label: "Shubham", number: "+91 80813 05371" },
    { label: "Arvind", number: "+91 88108 66269" },
  ],
  whatsappNumber: "918081305371", // Primary WhatsApp number
  whatsappPrefill: "Hi Shubham & Arvind, we would like to discuss a project.",
  // Get a free access key at https://web3forms.com to receive contact form leads in your inbox
  web3formsAccessKey: "7d939ccc-d3cf-495a-b1af-8e6473a2cb36",
  location: "Lanka, Varanasi, UP",
};

export function getWhatsAppUrl(): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappPrefill
  )}`;
}

export const capabilitiesMarquee = [
  "Next.js & React",
  "Full-Stack Node.js",
  "Technical SEO",
  "Meta Ads (FB & IG)",
  "Google Search Ads",
  "GA4 & Tag Manager",
  "High-Converting Landing Pages",
  "Cloudflare Edge Hosting",
];

export const founders = [
  {
    name: "Shubham Kumar",
    role: "Co-Founder · Full-Stack Developer",
    initials: "SK",
    photo: "/images/shubham.jpg",
    bio: "Builds fast, maintainable web applications and landing pages from database to UI using Next.js, React, Node.js, and modern APIs.",
    focus: ["Next.js & React", "Node.js & APIs", "Database Design", "Core Web Vitals"],
  },
  {
    name: "Arvind Kr. Patel",
    role: "Co-Founder · SEO & Paid Ads",
    initials: "AP",
    photo: "/images/arvind.jpg",
    bio: "Drives qualified traffic and measurable leads through technical SEO, Meta Ads, Google Ads, and clean conversion tracking.",
    focus: ["Technical & Local SEO", "Meta Ads", "Google Search Ads", "GA4 & Pixel Setup"],
  },
];

export const services = {
  engineering: {
    label: "01 / Engineering",
    title: "Full-Stack Web Development",
    lead: "Led by Shubham Kumar",
    description:
      "Production-ready websites and web apps engineered for speed, clean UX, and search engine crawlability—not bloated templates.",
    items: [
      {
        name: "Custom Business & Agency Websites",
        detail: "Fast, responsive Next.js sites tailored to convert visitors into inquiries.",
      },
      {
        name: "Full-Stack Web & Desktop Apps",
        detail: "Custom dashboards, booking portals, REST APIs, and offline Electron.js desktop software.",
      },
      {
        name: "High-Converting Ad Landing Pages",
        detail: "Sub-second load times built specifically for Meta & Google Ads traffic.",
      },
      {
        name: "Technical Performance & Hosting",
        detail: "95+ Lighthouse scores, clean semantic HTML, and edge deployment.",
      },
    ],
  },
  growth: {
    label: "02 / Growth",
    title: "SEO, Meta Ads & Google Ads",
    lead: "Led by Arvind Kr. Patel",
    description:
      "Targeted acquisition systems that put your new website in front of buyers actively searching or scrolling.",
    items: [
      {
        name: "Technical & On-Page SEO",
        detail: "Keyword architecture, schema markup, sitemaps, and search console setup.",
      },
      {
        name: "Google Search & Lead Ads",
        detail: "High-intent search campaigns structured to minimize wasted ad spend.",
      },
      {
        name: "Meta Ads (Facebook & Instagram)",
        detail: "Creative testing, audience targeting, retargeting, and lead-form funnels.",
      },
      {
        name: "Analytics & Conversion Tracking",
        detail: "GA4, Google Tag Manager, and Meta Pixel events wired directly into code.",
      },
    ],
  },
};

// Demo & Live Projects
export const projects: Project[] = [
  {
    id: "01",
    title: "Online Sweets & Dry Fruits Store",
    category: "Full-Stack",
    summary:
      "Full-stack e-commerce storefront for traditional sweets and dry fruits featuring categorized product catalogs, shopping cart, order management, and a responsive checkout flow.",
    outcome: "Live E-Commerce Store",
    stack: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    liveUrl: "https://laddoostore.great-site.net/Myproject.php",
    image: "/images/projects/sweets-store.jpg",
    accent: "#0F523A",
  },
  {
    id: "02",
    title: "MediBill Pro — Pharmacy Billing & Stock App",
    category: "Desktop App",
    summary:
      "Offline medical store billing and inventory desktop app with automated CGST/SGST invoicing, batch & expiry alerts, patient credit ledger, sales analytics, and one-click database backup.",
    outcome: "Offline Billing + GST + Inventory",
    stack: ["Electron.js", "React", "Node.js", "Express", "SQLite"],
    videoUrl: "https://youtu.be/XL1kER6QA9E",
    image: "/images/projects/medibill-pro.jpg",
    accent: "#1E3A5F",
  },
  {
    id: "03",
    title: "AuraType — Bilingual Typing Master App",
    category: "Desktop App",
    summary:
      "Offline Windows desktop typing trainer for English (QWERTY) and Hindi (19 Mangal Inscript lessons) featuring live WPM & accuracy tests, error-lock mode, weak-word drills, and progress charts.",
    outcome: "English + Hindi Typing Suite",
    stack: ["Electron.js", "Electron Builder", "HTML/CSS", "JavaScript", "Node.js", "LocalStorage"],
    videoUrl: "https://youtu.be/Mnrh_abyq7g",
    image: "/images/projects/auratype.jpg",
    accent: "#C8552E",
  },
  {
    id: "04",
    title: "Varanasi Tour & Travel Website",
    category: "Full-Stack",
    summary:
      "Multi-page Varanasi pilgrimage & cab booking platform with a 12-temple interactive Google Maps route guide, 5-angle cab gallery, online booking, customer reviews, and a BCrypt-protected admin panel.",
    outcome: "Booking + Map + Admin Panel",
    stack: ["Node.js", "Express", "EJS", "SQLite"],
    videoUrl: "https://youtu.be/4iKhKwkDyQY",
    videoLabel: "Website Demo",
    secondaryVideoUrl: "https://youtu.be/4Fx3PY9z8-k",
    secondaryVideoLabel: "Admin Demo",
    image: "/images/projects/varanasi-travel.jpg",
    accent: "#5C4033",
  },
];

// Real Client Projects
export const clientProjects: ClientProject[] = [
  {
    id: "01",
    clientName: "Focus Aura Digital Studio",
    industry: "Photography & Studio",
    location: "Varanasi, UP",
    deliverable: "Luxury Website + Admin Dashboard",
    summary:
      "Built a complete luxury studio website and custom Admin Dashboard where the team manages packages, offers, reels, and client QR codes without any technical knowledge—plus fast mobile/desktop booking and photo access.",
    result: "Fast Mobile & Desktop · Self-Managed Admin + QR Codes",
    stack: ["Luxury Website", "Admin Dashboard", "QR Client Access", "Booking"],
    liveUrl: "https://focusaurastudio.vercel.app/",
  },
];

// Real Client Reviews
export const clientReviews: ClientReview[] = [
  {
    id: "01",
    name: "Manav Tripathi",
    role: "Owner",
    company: "Focus Aura Digital Studio",
    location: "Varanasi",
    service: "Website + Admin Dashboard",
    rating: 5,
    quote:
      "AS Digital Web ne humare studio (Focus Aura Digital Studio) ke liye ek complete luxury website aur Admin Dashboard banaya hai. Ab hum khud bina kisi technical knowledge ke packages, offers, reels, aur client QR codes manage kar paate hain. Website mobile aur desktop dono par bahut smooth aur fast chalti hai — clients ko bhi booking aur photo access karna kaafi pasand aa raha hai. Full paisa vasool aur trustworthy kaam!",
  },
];

export const processSteps = [
  {
    step: "01",
    timeline: "Day 1–2",
    title: "Discovery & Audit",
    description:
      "We understand your business, offer, and target customers—then map out both the site structure and traffic plan together.",
  },
  {
    step: "02",
    timeline: "Day 3–8",
    title: "Design & Full-Stack Build",
    description:
      "Shubham builds a fast, responsive, custom-coded website or web app with clean UI and mobile-first ergonomics.",
  },
  {
    step: "03",
    timeline: "Day 9–11",
    title: "SEO & Tracking Setup",
    description:
      "Arvind wires up on-page SEO, sitemaps, GA4, Tag Manager, and Meta Pixel before launch so zero data is lost.",
  },
  {
    step: "04",
    timeline: "Day 12+",
    title: "Launch & Lead Generation",
    description:
      "We deploy to global edge servers for instant load speeds and launch targeted Google & Meta campaigns to bring in inquiries.",
  },
];

export const whyUsItems: WhyUsItem[] = [
  {
    id: "01",
    title: "Code + Growth Under One Roof",
    description:
      "Most agencies either code or run ads. We pair custom Full-Stack Engineering with SEO, Meta Ads, and Google Ads so your site is built to convert traffic from day one.",
  },
  {
    id: "02",
    title: "Sub-Second Speed (95+ Lighthouse)",
    description:
      "No slow WordPress templates or bloated plugins. Hand-coded Next.js, React, and Node.js builds that load fast and keep ad bounce rates low.",
  },
  {
    id: "03",
    title: "Direct Founder Access",
    description:
      "You talk directly to Shubham Kumar (Engineering) and Arvind Kr. Patel (SEO & Ads)—zero middlemen, zero miscommunication.",
  },
  {
    id: "04",
    title: "Tracking & SEO Baked In",
    description:
      "GA4, Google Tag Manager, Meta Pixel, Schema markup, and clean sitemaps are wired into the build before launch—never bolted on later.",
  },
  {
    id: "05",
    title: "Self-Managed Dashboards & Offline Apps",
    description:
      "Need an easy Admin Panel (like Focus Aura Digital Studio) or offline GST billing software? We build custom tools you own with zero monthly lock-in.",
  },
  {
    id: "06",
    title: "Transparent Scope & Fast Turnaround",
    description:
      "Clear timelines, fixed milestone quotes after a free 15-min call, and reliable post-launch support without surprise retainers.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "How long does it take to launch a website?",
    answer:
      "A high-converting landing page or business website typically takes 7–10 days. Full-stack web applications with custom dashboards or APIs take 2–4 weeks depending on scope.",
  },
  {
    question: "Why choose custom Next.js code over WordPress templates?",
    answer:
      "Custom-coded Next.js sites load in under a second, score 95+ on Google PageSpeed, have zero plugin bloat or security headaches, and convert significantly better when you send paid Meta or Google Ads traffic.",
  },
  {
    question: "Can you handle both the website and running our Ads/SEO?",
    answer:
      "Yes—that is our biggest advantage. Shubham handles the full-stack engineering while Arvind handles Technical SEO, Meta Ads, Google Ads, and conversion tracking so everything works together seamlessly.",
  },
  {
    question: "How do pricing and payments work?",
    answer:
      "We give you a clear, fixed quote after a free 15-minute discovery call—no hidden fees. Projects typically start with a milestone upfront and the remainder upon launch.",
  },
  {
    question: "Do you work with local businesses in Varanasi as well as remote clients?",
    answer:
      "Yes. Based in Lanka, Varanasi (UP), we work in person with local clinics, hotels, stores, and coaching institutes, and remotely with startups and businesses across India and worldwide.",
  },
  {
    question: "Do you provide support after the website goes live?",
    answer:
      "Yes. Every build includes post-launch support for bug fixes, tracking verification, and minor updates, plus optional monthly retainers for ongoing SEO and ad optimization.",
  },
];
