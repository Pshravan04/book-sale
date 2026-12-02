export interface CategoryItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  sampleTitles: string[];
  accentColor: string;
  spineLabel: string;
  languages: ("English" | "Hindi")[];
  coverImage: string;
}

export interface BookExample {
  id: string;
  title: string;
  author: string;
  categorySlug: string;
  categoryName: string;
  language: "English" | "Hindi & English";
  spineColor: string;
  coverTone: "forest" | "ivory" | "charcoal" | "gold";
  summary: string;
  coverImage: string;
  sourceImage?: string;
}

export interface AudienceBlock {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  focusCategories: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  topic: "Delivery" | "Access & Formats" | "Pricing & Policy" | "Content";
}

export const BUSINESS_INFO = {
  brandName: "Divy Library",
  domain: "https://divylibrary.in",
  supportEmail: "support@divylibrary.com",
  checkoutUrl:
    process.env.NEXT_PUBLIC_CHECKOUT_URL || "https://superprofile.bio/vp/pvd1ReoG",
  campaignEyebrow: "YOUR 2027 READING JOURNEY STARTS HERE.",
  announcementText: "A NEW YEAR IS COMING. MAKE ROOM FOR NEW KNOWLEDGE.",
  digitalDisclaimer:
    "Divy Library provides digital eBook and audiobook collections delivered electronically. No physical books are shipped. Reading outcomes depend on individual effort and application.",
};

export const BUNDLE_PRODUCT = {
  id: "divy-mega-bundle-12000",
  name: "12,000+ eBook Mega Bundle",
  tagline: "One Library. Thousands of Possibilities.",
  priceInr: 199,
  referencePriceInr: 3799,
  currency: "INR",
  ebookCountLabel: "12,000+ eBooks",
  categoryCountLabel: "16+ Categories",
  languagesLabel: "Hindi & English",
  formatLabel: "PDF Format (Organized by Category Folders)",
  deliveryMethod:
    "Instant digital access via a Google Drive link delivered to your email after payment.",
  accessType: "One-time payment · Lifetime access · No recurring subscriptions",
  compatibility: "Readable on mobile phones, tablets, laptops, and desktop computers",
  bonusHeadline: "500GB Premium Audiobooks Bonus",
  bonusItems: [
    {
      title: "500GB Premium Audiobooks",
      description:
        "Included at no extra cost with the 12,000+ eBook Mega Bundle. Delivered digitally alongside your library access link.",
    },
    {
      title: "Quick Start Reading Guide",
      description:
        "A structured orientation sheet to help you navigate the 16+ category folders without feeling overwhelmed.",
    },
    {
      title: "Best Categories to Start With",
      description:
        "Curated starting points mapped to your immediate learning goals for 2027.",
    },
    {
      title: "Recommended Reading Path",
      description:
        "An optional step-by-step sequence covering mindset, habits, communication, and practical skills.",
    },
    {
      title: "Productivity Resource Sheet",
      description:
        "Reference templates and checklists designed to support consistent daily reading.",
    },
    {
      title: "Beginner Success Checklist",
      description:
        "Simple milestones to turn reading into actionable weekly takeaways.",
    },
  ],
  sourceGallery: [
    {
      src: "/images/source/books-english-1.jpg",
      alt: "English Bestseller eBooks — Think & Grow Rich, Atomic Habits, Ikigai",
      label: "English Bestsellers Preview",
    },
    {
      src: "/images/source/books-english-2.jpg",
      alt: "Business & Sales eBooks — 10X Rule, Zero to One, Sales Bible",
      label: "Business & Sales Preview",
    },
    {
      src: "/images/source/books-hindi-1.jpg",
      alt: "Hindi Bestseller eBooks Collection — Rich Dad, Body Language, Mind Power",
      label: "Hindi Collection Preview",
    },
    {
      src: "/images/source/books-hindi-2.jpg",
      alt: "Hindi eBooks Collection — Psychology of Money, Rich Dad Poor Dad",
      label: "Hindi Finance & Mindset Preview",
    },
  ],
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: "online-earning",
    slug: "online-earning",
    title: "Online Earning",
    description:
      "Practical playbooks on digital income streams, remote work, and building sustainable side ventures.",
    sampleTitles: ["Digital Income Foundations", "Remote Venture Playbook"],
    accentColor: "#183B32",
    spineLabel: "01 · INCOME",
    languages: ["English", "Hindi"],
    coverImage: "/images/books/rich-dad-poor-dad.jpg",
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Search, performance campaigns, funnel architecture, and audience acquisition fundamentals.",
    sampleTitles: ["Modern Funnel Strategy", "Growth & Analytics Guide"],
    accentColor: "#244D42",
    spineLabel: "02 · MARKETING",
    languages: ["English", "Hindi"],
    coverImage: "/images/books/zero-to-one.jpg",
  },
  {
    id: "sales",
    slug: "sales",
    title: "Sales",
    description:
      "Consultative selling, objection handling, negotiation frameworks, and B2B closing principles.",
    sampleTitles: ["The Sales Bible", "The 10X Rule"],
    accentColor: "#183B32",
    spineLabel: "03 · SALES",
    languages: ["English", "Hindi"],
    coverImage: "/images/books/sales-bible.jpg",
  },
  {
    id: "freelancing",
    slug: "freelancing",
    title: "Freelancing",
    description:
      "Client acquisition, proposal writing, pricing your craft, and managing independent retainers.",
    sampleTitles: ["Independent Consultant Handbook", "Client Retention Systems"],
    accentColor: "#2E473E",
    spineLabel: "04 · CRAFT",
    languages: ["English"],
    coverImage: "/images/books/the-10x-rule.jpg",
  },
  {
    id: "ai-tools",
    slug: "ai-tools",
    title: "AI & Tools",
    description:
      "Prompt workflows, automation thinking, and applying modern AI tools to everyday knowledge work.",
    sampleTitles: ["Applied AI Workflows", "Productivity Automation"],
    accentColor: "#183B32",
    spineLabel: "05 · AI & TECH",
    languages: ["English"],
    coverImage: "/images/books/zero-to-one.jpg",
  },
  {
    id: "business",
    slug: "business",
    title: "Business",
    description:
      "Strategy, product differentiation, operations, and timeless lessons from company builders.",
    sampleTitles: ["Zero to One", "Principles of Scale"],
    accentColor: "#252525",
    spineLabel: "06 · STRATEGY",
    languages: ["English", "Hindi"],
    coverImage: "/images/books/zero-to-one.jpg",
  },
  {
    id: "branding",
    slug: "branding",
    title: "Branding",
    description:
      "Positioning, visual identity, storytelling, and building memorable trust with an audience.",
    sampleTitles: ["Brand Positioning Craft", "Story-Driven Identity"],
    accentColor: "#183B32",
    spineLabel: "07 · BRAND",
    languages: ["English"],
    coverImage: "/images/books/atomic-habits.jpg",
  },
  {
    id: "content-creation",
    slug: "content-creation",
    title: "Content Creation",
    description:
      "Editorial calendars, scriptwriting, audience psychology, and consistent publishing habits.",
    sampleTitles: ["Creator Systems", "Visual Storytelling"],
    accentColor: "#2B4C41",
    spineLabel: "08 · CREATORS",
    languages: ["English", "Hindi"],
    coverImage: "/images/books/ikigai.jpg",
  },
  {
    id: "productivity",
    slug: "productivity",
    title: "Productivity",
    description:
      "Deep work, time architecture, habit formation, and eliminating distraction in a noisy world.",
    sampleTitles: ["Atomic Habits", "Deep Focus Frameworks"],
    accentColor: "#183B32",
    spineLabel: "09 · FOCUS",
    languages: ["English", "Hindi"],
    coverImage: "/images/books/atomic-habits.jpg",
  },
  {
    id: "communication",
    slug: "communication",
    title: "Communication",
    description:
      "Persuasive speaking, active listening, body language, and executive clarity in writing.",
    sampleTitles: ["Body Language", "Clear & Persuasive Speaking"],
    accentColor: "#252525",
    spineLabel: "10 · VOICE",
    languages: ["English", "Hindi"],
    coverImage: "/images/books/body-language.jpg",
  },
  {
    id: "personal-finance",
    slug: "personal-finance",
    title: "Personal Finance",
    description:
      "Wealth psychology, compounding, asset literacy, and long-term financial discipline.",
    sampleTitles: ["The Psychology of Money", "Rich Dad Poor Dad"],
    accentColor: "#183B32",
    spineLabel: "11 · WEALTH",
    languages: ["English", "Hindi"],
    coverImage: "/images/books/psychology-of-money.jpg",
  },
  {
    id: "mindset",
    slug: "mindset",
    title: "Mindset",
    description:
      "Mental resilience, overcoming procrastination, and cultivating clarity under pressure.",
    sampleTitles: ["Think & Grow Rich", "Mind Power"],
    accentColor: "#244D42",
    spineLabel: "12 · MINDSET",
    languages: ["English", "Hindi"],
    coverImage: "/images/books/think-and-grow-rich.jpg",
  },
  {
    id: "self-development",
    slug: "self-development",
    title: "Self Development",
    description:
      "Purpose, daily rituals, emotional intelligence, and lifelong personal growth.",
    sampleTitles: ["Ikigai", "Daily Mastery"],
    accentColor: "#183B32",
    spineLabel: "13 · GROWTH",
    languages: ["English", "Hindi"],
    coverImage: "/images/books/ikigai.jpg",
  },
  {
    id: "ecommerce",
    slug: "ecommerce",
    title: "Ecommerce",
    description:
      "Online storefront fundamentals, product positioning, merchandising, and conversion.",
    sampleTitles: ["Digital Storefront Guide", "Product Launch Playbook"],
    accentColor: "#2E473E",
    spineLabel: "14 · COMMERCE",
    languages: ["English"],
    coverImage: "/images/books/the-10x-rule.jpg",
  },
  {
    id: "copywriting",
    slug: "copywriting",
    title: "Copywriting",
    description:
      "Direct-response writing, headlines, storytelling structure, and ethical persuasion.",
    sampleTitles: ["Words That Convert", "Headline Craft"],
    accentColor: "#252525",
    spineLabel: "15 · WRITING",
    languages: ["English"],
    coverImage: "/images/books/sales-bible.jpg",
  },
  {
    id: "career-growth",
    slug: "career-growth",
    title: "Career Growth",
    description:
      "Interview readiness, leadership presence, skill stacking, and navigating career transitions.",
    sampleTitles: ["Career Architecture", "Leadership Foundations"],
    accentColor: "#183B32",
    spineLabel: "16 · CAREER",
    languages: ["English", "Hindi"],
    coverImage: "/images/books/mind-power.jpg",
  },
];

export const FEATURED_BOOKS: BookExample[] = [
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "Included in Bundle",
    categorySlug: "productivity",
    categoryName: "Productivity",
    language: "Hindi & English",
    spineColor: "#183B32",
    coverTone: "forest",
    summary:
      "A practical framework for building small daily routines that compound into lasting behavioral change.",
    coverImage: "/images/books/atomic-habits.jpg",
    sourceImage: "/images/source/books-english-1.jpg",
  },
  {
    id: "psychology-of-money",
    title: "The Psychology of Money",
    author: "Included in Bundle",
    categorySlug: "personal-finance",
    categoryName: "Personal Finance",
    language: "Hindi & English",
    spineColor: "#252525",
    coverTone: "ivory",
    summary:
      "Timeless lessons on wealth, greed, patience, and how human behavior shapes financial decisions.",
    coverImage: "/images/books/psychology-of-money.jpg",
    sourceImage: "/images/source/books-hindi-2.jpg",
  },
  {
    id: "rich-dad-poor-dad",
    title: "Rich Dad Poor Dad",
    author: "Included in Bundle",
    categorySlug: "personal-finance",
    categoryName: "Personal Finance",
    language: "Hindi & English",
    spineColor: "#183B32",
    coverTone: "charcoal",
    summary:
      "Foundational perspectives on assets, liabilities, and financial literacy beyond traditional schooling.",
    coverImage: "/images/books/rich-dad-poor-dad.jpg",
    sourceImage: "/images/source/books-hindi-1.jpg",
  },
  {
    id: "ikigai",
    title: "Ikigai",
    author: "Included in Bundle",
    categorySlug: "self-development",
    categoryName: "Self Development",
    language: "Hindi & English",
    spineColor: "#244D42",
    coverTone: "ivory",
    summary:
      "Reflections on purpose, calm focus, and sustainable daily habits for a meaningful life.",
    coverImage: "/images/books/ikigai.jpg",
    sourceImage: "/images/source/books-english-1.jpg",
  },
  {
    id: "think-and-grow-rich",
    title: "Think & Grow Rich",
    author: "Included in Bundle",
    categorySlug: "mindset",
    categoryName: "Mindset",
    language: "Hindi & English",
    spineColor: "#183B32",
    coverTone: "forest",
    summary:
      "Classic study on goal clarity, persistence, and disciplined execution.",
    coverImage: "/images/books/think-and-grow-rich.jpg",
    sourceImage: "/images/source/books-english-1.jpg",
  },
  {
    id: "zero-to-one",
    title: "Zero to One",
    author: "Included in Bundle",
    categorySlug: "business",
    categoryName: "Business",
    language: "English",
    spineColor: "#252525",
    coverTone: "charcoal",
    summary:
      "Notes on startups, original thinking, and building products that create new value.",
    coverImage: "/images/books/zero-to-one.jpg",
    sourceImage: "/images/source/books-english-2.jpg",
  },
  {
    id: "the-10x-rule",
    title: "The 10X Rule",
    author: "Included in Bundle",
    categorySlug: "sales",
    categoryName: "Sales",
    language: "English",
    spineColor: "#183B32",
    coverTone: "gold",
    summary:
      "Setting ambitious targets and aligning daily effort with high-impact execution.",
    coverImage: "/images/books/the-10x-rule.jpg",
    sourceImage: "/images/source/books-english-2.jpg",
  },
  {
    id: "sales-bible",
    title: "The Sales Bible",
    author: "Included in Bundle",
    categorySlug: "sales",
    categoryName: "Sales",
    language: "English",
    spineColor: "#2E473E",
    coverTone: "ivory",
    summary:
      "Structured approaches to prospecting, trust-building, and closing conversations.",
    coverImage: "/images/books/sales-bible.jpg",
    sourceImage: "/images/source/books-english-2.jpg",
  },
  {
    id: "body-language",
    title: "Body Language",
    author: "Included in Bundle",
    categorySlug: "communication",
    categoryName: "Communication",
    language: "Hindi & English",
    spineColor: "#183B32",
    coverTone: "forest",
    summary:
      "Understanding non-verbal cues to communicate with greater confidence and empathy.",
    coverImage: "/images/books/body-language.jpg",
    sourceImage: "/images/source/books-hindi-1.jpg",
  },
  {
    id: "mind-power",
    title: "Mind Power",
    author: "Included in Bundle",
    categorySlug: "mindset",
    categoryName: "Mindset",
    language: "Hindi & English",
    spineColor: "#252525",
    coverTone: "charcoal",
    summary:
      "Practical exercises for concentration, memory, and constructive mental habits.",
    coverImage: "/images/books/mind-power.jpg",
    sourceImage: "/images/source/books-hindi-1.jpg",
  },
];

export const AUDIENCE_PROFILES: AudienceBlock[] = [
  {
    id: "students",
    title: "Students",
    subtitle: "Beyond the Syllabus",
    description:
      "Build practical literacy in personal finance, communication, and study habits that formal textbooks rarely cover.",
    focusCategories: ["Self Development", "Productivity", "Career Growth"],
  },
  {
    id: "freelancers",
    title: "Freelancers",
    subtitle: "Skills That Compound",
    description:
      "Sharpen client communication, proposal writing, and pricing confidence to build steadier independent work.",
    focusCategories: ["Freelancing", "Copywriting", "Sales"],
  },
  {
    id: "job-seekers",
    title: "Job Seekers",
    subtitle: "Stand Out With Clarity",
    description:
      "Strengthen workplace communication, AI fluency, and structured problem-solving before your next interview.",
    focusCategories: ["Career Growth", "Communication", "AI & Tools"],
  },
  {
    id: "creators",
    title: "Content Creators",
    subtitle: "Craft & Consistency",
    description:
      "Study audience psychology, storytelling structure, and sustainable publishing workflows.",
    focusCategories: ["Content Creation", "Branding", "Copywriting"],
  },
  {
    id: "marketers",
    title: "Marketers",
    subtitle: "Strategy & Persuasion",
    description:
      "Deepen your command of digital funnels, brand positioning, and conversion-focused messaging.",
    focusCategories: ["Digital Marketing", "Ecommerce", "Copywriting"],
  },
  {
    id: "business-owners",
    title: "Business Owners",
    subtitle: "Scale With Structure",
    description:
      "Explore frameworks for sales systems, leadership, financial discipline, and long-term business thinking.",
    focusCategories: ["Business", "Sales", "Personal Finance"],
  },
];

export const READING_JOURNEY = [
  {
    week: "Week 01",
    phase: "Discover",
    focus: "Mindset & Self Development",
    description:
      "Choose two foundational titles from Mindset or Self Development and establish a calm 20-minute daily reading ritual.",
  },
  {
    week: "Week 02",
    phase: "Learn",
    focus: "Core Skill Acquisition",
    description:
      "Dive into one practical folder — Personal Finance, AI & Tools, Digital Marketing, or Copywriting — and take structured notes.",
  },
  {
    week: "Week 03",
    phase: "Apply",
    focus: "Real-World Practice",
    description:
      "Test one framework from Sales, Communication, or Freelancing in your daily work, studies, or creative projects.",
  },
  {
    week: "Week 04",
    phase: "Grow",
    focus: "Review & Momentum",
    description:
      "Pair an audiobook from the 500GB bonus during commutes and map out your next month of reading across the 16+ categories.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "delivery",
    topic: "Delivery",
    question: "How will I receive the 12,000+ eBook Mega Bundle?",
    answer:
      "Immediately after completing your payment, you receive instant digital access via a Google Drive link delivered to your email address. No physical books are shipped.",
  },
  {
    id: "instant-access",
    topic: "Delivery",
    question: "Is this instant download, or do I have to wait?",
    answer:
      "Access is delivered digitally within minutes of a completed payment so you can open the organized folders right away.",
  },
  {
    id: "devices",
    topic: "Access & Formats",
    question: "Can I read the eBooks on my mobile phone, tablet, and laptop?",
    answer:
      "Yes. All eBooks are provided in standard PDF format, which opens smoothly on Android and iOS phones, tablets, iPads, Windows PCs, and Macs.",
  },
  {
    id: "organization",
    topic: "Access & Formats",
    question: "Are the 12,000+ eBooks organized by category?",
    answer:
      "Yes. Rather than a single messy folder, the library is sorted into 16+ category folders (Business, AI & Tools, Digital Marketing, Personal Finance, Self Development, and more) for straightforward browsing.",
  },
  {
    id: "languages",
    topic: "Content",
    question: "Which languages are included in the library?",
    answer:
      "The collection includes titles in both English and Hindi across key categories such as Personal Finance, Mindset, Self Development, and Business.",
  },
  {
    id: "one-time",
    topic: "Pricing & Policy",
    question: "Is ₹199 a one-time payment or a subscription?",
    answer:
      "It is a single one-time payment of ₹199 (advertised against the ₹3,799 reference price). There are no recurring monthly fees, hidden charges, or renewals.",
  },
  {
    id: "lifetime",
    topic: "Access & Formats",
    question: "What does lifetime access mean?",
    answer:
      "Once you unlock the bundle, you can download and keep the files on your own devices permanently, and revisit the organized library whenever you want.",
  },
  {
    id: "audiobooks",
    topic: "Content",
    question: "How does the 500GB Premium Audiobooks bonus work?",
    answer:
      "Every buyer who unlocks the 12,000+ eBook Mega Bundle is eligible for the 500GB Premium Audiobooks bonus at no extra cost. Access instructions are included alongside your digital library delivery.",
  },
  {
    id: "refunds",
    topic: "Pricing & Policy",
    question: "What is your refund policy for digital products?",
    answer:
      "Because this is an instant digital download, refunds are generally not issued for a change of mind once access has been successfully delivered. However, you are eligible for support or a refund if payment succeeded without delivery, if you were charged twice for the same order, if a file is damaged and cannot be replaced, or if the product differs materially from its description.",
  },
  {
    id: "support",
    topic: "Delivery",
    question: "What if I need help accessing my files after purchase?",
    answer:
      "You can reach our support team anytime at support@divylibrary.com with your order email or transaction reference, and we will restore your access link.",
  },
];
