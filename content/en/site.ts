/**
 * All shared English copy lives here. A Spanish version can be added as
 * content/es/site.ts with the same shape, and served under /es/ later.
 *
 * Anything in [SQUARE BRACKETS] is a placeholder for you to fill in.
 * Placeholders show on local builds and deploy previews, and are hidden on the
 * live site until filled.
 */

/** URL of the Outsourced Business Operations service page. */
export const OPERATIONS_PATH = "/services/outsourced-business-operations/";

export const site = {
  /** Your calendar booking link (Calendly, Cal.com, etc.). */
  bookingUrl: "[BOOKING LINK]",
  /** Optional public contact details for the footer. Leave as-is to hide. */
  contactEmail: "[CONTACT EMAIL]",
  contactPhone: "[CONTACT PHONE]",

  nav: [
    { label: "Hiring", href: "/#hiring" },
    { label: "Business Operations", href: OPERATIONS_PATH },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Industries", href: "/industries/" },
    { label: "About", href: "/about/" },
  ],
  ctaLabel: "Book a call",
  /** Small link for job seekers, shown in the header and on the contact page. */
  jobsLink: { label: "Find work", href: "/jobs/" },
  footer: {
    tagline: "Hiring for growing trade and service businesses, plus outsourced office operations when you need more than hiring.",
    parent: "An EchelonFox company",
    privacy: "Privacy policy",
    /** A link is shown only if its page exists; otherwise the label shows as plain text. */
    services: [
      { label: "Hiring & Recruitment", href: "/#hiring" },
      { label: "Business Operations", href: OPERATIONS_PATH },
    ],
    industries: [
      { label: "Cleaning companies", href: "/cleaning-companies/" },
      { label: "Roofing", href: "/industries/roofing/" },
      { label: "HVAC, Plumbing & Electrical", href: "/industries/hvac-plumbing-electrical/" },
    ],
    resources: [
      { label: "Insights", href: "/insights/" },
      { label: "All industries", href: "/industries/" },
      { label: "About", href: "/about/" },
      { label: "Find work", href: "/jobs/" },
      { label: "Buscar trabajo", href: "/es/trabajos/" },
    ],
    company: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "FAQ", href: "/#faq" },
      { label: "Book a call", href: "/contact/" },
    ],
  },
};

export const home = {
  seo: {
    title: "HireGladd | Hiring for owner-run businesses",
    description:
      "We find and screen the field and office staff you need, for one flat monthly fee. You only meet people worth your time.",
  },
  hero: {
    eyebrow: "Hiring for growing businesses",
    headline: "We find your people.",
    headlineAccent: "You run your business.",
    subhead:
      "HireGladd finds and screens the field and office staff you need, for one flat monthly fee. You only meet the people worth your time. Need help running the office too? Our team can handle that as well.",
    secondaryCta: "See the roles we fill",
    points: ["One flat monthly fee", "No per-hire fees", "English and Spanish"],
    /** Illustration only: shows what working with us looks like. Not real client data. */
    board: {
      title: "Your open roles",
      caption: "Example of how we track your open roles.",
      rows: [
        { role: "Field technician", status: "Interview set", icon: "calendar" },
        { role: "Cleaner, night shift", status: "Shortlist ready", icon: "sparkle" },
        { role: "Crew lead", status: "Screening", icon: "hardhat" },
        { role: "Office coordinator", status: "Started Monday", icon: "clipboard" },
      ],
    },
  },
  /** The two services, shown right under the hero. Hiring stays first. */
  services: {
    label: "Our services",
    items: [
      {
        icon: "users",
        tag: "Hiring & Recruitment",
        title: "We find the people your business needs.",
        body: "Field and office staff, screened before you meet them, for one flat monthly fee.",
        href: "/#hiring",
        linkLabel: "See how hiring works",
      },
      {
        icon: "inbox",
        tag: "Outsourced Business Operations",
        title: "We help run your office while you run your business.",
        body: "Customer calls, scheduling, estimate follow-up and admin work, handled by our team as an ongoing monthly service.",
        href: OPERATIONS_PATH,
        linkLabel: "Explore Business Operations",
      },
    ],
  },
  problem: {
    heading: "Sound familiar?",
    items: [
      {
        icon: "users",
        title: "You're always hiring.",
        body: "Someone quits, someone doesn't come back, and you're posting ads again.",
      },
      {
        icon: "chat",
        title: "The story changes in the interview.",
        body: "They said they had the experience. Then you sit down with them and hear something else.",
      },
      {
        icon: "calendar",
        title: "They say yes, then don't show up.",
        body: "You clear your morning for interviews, and no one comes.",
      },
    ],
    closer: "You started a business, not an HR department. We take hiring off your plate.",
  },
  industries: {
    heading: "Built for the businesses that hire the most",
    allLink: "See all industries",
    /**
     * A card links only if its page exists. "/cleaning-companies/" has no page yet,
     * so that card shows without a link until the page is added.
     */
    cards: [
      {
        name: "Cleaning companies",
        icon: "sparkle",
        body: "Cleaners, floor techs and team leads who show up, so you stop covering shifts yourself.",
        href: "/cleaning-companies/",
        linkLabel: "See how we help cleaning companies",
      },
      {
        name: "Roofing",
        icon: "roof",
        body: "Roofers, laborers, crew leads and estimators, hired before your busy season, not during it.",
        href: "/industries/roofing/",
        linkLabel: "See how we help roofers",
      },
      {
        name: "HVAC, Plumbing & Electrical",
        icon: "wrench",
        body: "Techs, apprentices and dispatchers, so your trucks stay on the road.",
        href: "/industries/hvac-plumbing-electrical/",
        linkLabel: "See how we help trade companies",
      },
    ],
    notListedBefore: "Don't see your industry?",
    notListedLink: "Book a call",
    notListedAfter: "and ask.",
  },
  whatYouGet: {
    id: "hiring",
    heading: "People worth meeting, not a pile of applications",
    body: "We find people, talk to them first and only send you the ones who are ready to work. You interview, you decide.",
    points: [
      { icon: "check", text: "Screened before you ever talk to them" },
      { icon: "calendar", text: "Interviews booked on your schedule" },
      { icon: "refresh", text: "If a new hire leaves in their first 30 days, we replace them at no extra cost" },
    ],
  },
  roles: {
    id: "roles",
    heading: "Roles we fill",
    groups: [
      {
        icon: "hardhat",
        title: "Field and frontline",
        points: ["Technicians and installers", "Crew members and crew leads", "Cleaners and janitorial staff", "Helpers and trainees"],
      },
      {
        icon: "users",
        title: "Office",
        points: ["Receptionists and customer service reps", "Dispatchers and schedulers", "Admin assistants and coordinators", "Estimators"],
      },
    ],
  },
  howItWorks: {
    heading: "Three simple steps",
    steps: [
      {
        title: "A short call.",
        body: "Tell us which roles you need to fill and what a good hire looks like for you.",
      },
      {
        title: "We send you people worth meeting.",
        body: "You interview them and make the final call. You run your usual background check, the same as you do now.",
      },
      {
        title: "One flat monthly fee.",
        body: "No per-hire fees and no surprise bills.",
      },
    ],
  },
  promise: {
    heading: "We only win when you do",
    items: [
      {
        icon: "refresh",
        title: "Free replacement.",
        body: "If a new hire leaves in their first 30 days, we find you someone else at no extra cost.",
      },
      {
        icon: "tag",
        title: "Nothing worth your time, no charge.",
        body: "If we don't send you anyone worth interviewing in a month, you don't pay for that month.",
      },
      {
        icon: "shield",
        title: "No charge to job seekers.",
        body: "Candidates never pay us anything, so good people are glad to work with us.",
      },
    ],
  },
  compare: {
    heading: "One flat fee. Not a cut of every hire.",
    columns: ["Typical recruiter", "HireGladd"],
    rows: [
      { label: "How you pay", them: "A share of each new hire's yearly pay", us: "One flat monthly fee" },
      { label: "Hiring several people", them: "A new fee for every hire", us: "Same flat fee" },
      { label: "Someone quits early", them: "Often your problem", us: "We replace them, free" },
      { label: "Office help", them: "Not part of the deal", us: "Available when you need it" },
    ],
  },
  office: {
    id: "office-support",
    icon: "inbox",
    eyebrow: "Outsourced Business Operations",
    heading: "Need more than just hiring?",
    body: "HireGladd also provides outsourced office and operational support for businesses that need more than recruitment. From answering customer calls and scheduling crews to following up on estimates and managing administrative work, we help keep your business running.",
    points: [
      "Answer customer calls and book appointments",
      "Schedule crews and coordinate jobs",
      "Follow up on open estimates",
      "Prepare invoices and keep records up to date",
    ],
    button: "Explore Business Operations",
    href: OPERATIONS_PATH,
  },
  why: {
    label: "Why HireGladd",
    items: [
      {
        icon: "chat",
        title: "English and Spanish.",
        body: "We talk with your candidates and your customers in either language.",
      },
      {
        icon: "tools",
        title: "Nothing new to learn.",
        body: "We work with your phone, your email and the tools you already use.",
      },
      {
        icon: "check",
        title: "You stay in charge.",
        body: "Every hiring decision is yours. We make sure the right people get to your door.",
      },
    ],
  },
  faq: {
    heading: "Questions owners ask",
    items: [
      {
        q: "What kind of businesses do you work with?",
        a: "Owner-run businesses that hire often, mostly cleaning, roofing and HVAC, plumbing and electrical companies.",
      },
      {
        q: "How much does it cost?",
        a: "One flat monthly fee, based on how many people you need. We'll give you the price on a short call. No per-hire fees.",
      },
      {
        q: "What roles do you hire for?",
        a: "Field roles like technicians, crew members and cleaners, and office roles like dispatchers, receptionists and estimators.",
      },
      {
        q: "What if someone quits early?",
        a: "If they leave in their first 30 days, we find a replacement at no extra cost.",
      },
      {
        q: "Who runs background checks?",
        a: "You do, the same way you do now. You make every hiring decision.",
      },
      {
        q: "Do job seekers pay anything?",
        a: "No. Never. If you're looking for work, you can apply on our Find work page, in English or Spanish.",
      },
      {
        q: "Can you hire Spanish-speaking candidates?",
        a: "Yes. We talk with candidates in English and Spanish.",
      },
      {
        q: "Can you help with office work too?",
        a: "Yes. Our Outsourced Business Operations service covers customer calls, crew scheduling, estimate follow-up, invoicing and other admin work, handled by our team inside your own phone, email and software. It's an ongoing monthly service, priced in a proposal based on what you need.",
      },
    ],
  },
  finalCta: {
    heading: "Stop spending your nights hiring.",
    body: "Book a short call. Tell us which roles you need to fill, and we'll tell you plainly how we'd fill them.",
  },
};

/** Shared "How it works" section, used on the homepage and every industry page. */
export const howItWorks = {
  eyebrow: "How it works",
  heading: "Three simple steps",
  steps: [
    {
      title: "A short call.",
      body: "Tell us which roles you need to fill and what a good hire looks like for you.",
    },
    {
      title: "We line up candidates.",
      body: "You meet only the people worth your time. We work in your own tools, so there's nothing new to learn.",
    },
    {
      title: "One flat monthly fee.",
      body: "No per-hire commissions and no surprise bills.",
    },
  ],
};

export const industriesIndex = {
  seo: {
    title: "Industries we serve",
    description:
      "HireGladd hires techs, crews and office staff for roofing, HVAC, plumbing, electrical and commercial cleaning companies with about 8 to 30 people.",
  },
  heading: "Industries we serve",
  intro:
    "We hire for owner-run trade and service companies, usually with 8 to 30 people. Pick your trade to see the roles we fill.",
  cardLink: "See how we help",
  notListed: {
    heading: "Don't see your trade?",
    body: "If you run a field service company with a small office, we may still be a fit. Book a call and ask.",
  },
};

export const about = {
  seo: {
    title: "About HireGladd",
    description:
      "HireGladd is the hiring team for owner-run trade and service companies: roofing, HVAC, plumbing, electrical and commercial cleaning. One flat monthly fee, English and Spanish.",
  },
  heading: "The hiring team small companies never had",
  intro:
    "HireGladd finds, screens and lines up field and office staff for owner-run trade and service companies. We work like an in-house hiring team, for one flat monthly fee, so the owner can stay on the jobs.",

  story: {
    eyebrow: "Why we exist",
    heading: "Hiring shouldn't fall on the owner at 10 p.m.",
    body: [
      "Owners of roofing, HVAC, plumbing, electrical and cleaning companies are some of the hardest-working people we know. Most of them are on job sites all day, short on people, and doing office work at night.",
      "Big companies have a recruiter, an HR person and an office manager. A company with 15 people usually has the owner. So the owner writes the job ads, sorts the applications, makes the calls, clears a morning for interviews, and then watches half the people not show up.",
      "We built HireGladd to be the hiring team those companies never had. Not a job board that sends you a pile of applications. Not an agency that takes a cut of every hire. A team that knows your company and keeps your roles filled.",
    ],
  },

  who: {
    eyebrow: "Who we work with",
    heading: "Built for trade and service companies",
    body: "Most of our clients are owner-run companies with about 8 to 30 people, the size where hiring is constant but there's no one whose job it is.",
    items: [
      { icon: "sparkle", title: "Commercial cleaning", body: "Night and weekend crews, floor techs and site supervisors." },
      { icon: "roof", title: "Roofing", body: "Roofers, laborers, crew leads and estimators, before the busy season." },
      { icon: "wrench", title: "HVAC, plumbing and electrical", body: "Techs, apprentices, installers and dispatchers." },
      { icon: "clipboard", title: "Their offices", body: "Dispatchers, schedulers, receptionists, estimators and admin staff." },
    ],
  },

  process: {
    eyebrow: "How we hire for you",
    heading: "What happens after the first call",
    steps: [
      {
        title: "We learn your company.",
        body: "Which roles, which shifts, what you pay, how far people can drive, and what a good hire looks like for you. The details that decide whether someone stays.",
      },
      {
        title: "We find people.",
        body: "We write clear job posts with the real pay, hours and location, in English and Spanish where it helps, and we reach out to candidates directly.",
      },
      {
        title: "We talk to them first.",
        body: "We call candidates quickly, check that the schedule, pay and commute work for them, and ask about their experience before you ever spend time on them.",
      },
      {
        title: "You meet the ones worth meeting.",
        body: "We book interviews on your schedule. You interview, run your usual background check, and make every hiring decision.",
      },
      {
        title: "We stay on it.",
        body: "Your fee covers the month, not a single hire, so we keep working your open roles. If a new hire leaves in their first 30 days, we replace them at no extra cost.",
      },
    ],
  },

  beliefs: {
    eyebrow: "What we believe",
    heading: "How we run the business",
    items: [
      {
        icon: "tag",
        title: "Flat fees keep us honest.",
        body: "When a recruiter earns a share of every hire's pay, more hires and higher salaries pay them more. One flat monthly fee means we're paid to find the right people, not the most people.",
      },
      {
        icon: "check",
        title: "Fewer, better candidates.",
        body: "A stack of 80 applications isn't help. A short list of people who want the job, can work the shift and can get there is.",
      },
      {
        icon: "chat",
        title: "Spanish isn't an extra.",
        body: "Many of the best cleaners, roofers and helpers speak Spanish first. We recruit, screen and follow up in Spanish as a normal part of the work.",
      },
      {
        icon: "shield",
        title: "Job seekers are never the product.",
        body: "Candidates never pay us anything. We're straight with them about pay and hours, and we call them back. Good people come back and send their friends.",
      },
      {
        icon: "users",
        title: "You stay in charge.",
        body: "We bring people to your door. Who you hire, what you pay and how you run your crew stay your call.",
      },
      {
        icon: "tools",
        title: "Nothing new to learn.",
        body: "We work with your phone, your email and the tools you already use, so working with us doesn't add work.",
      },
    ],
  },

  notUs: {
    eyebrow: "What we're not",
    heading: "How we're different",
    items: [
      {
        title: "Not a temp agency.",
        body: "The people we find become your employees, on your payroll, working for you long term. No markup on every hour they work.",
      },
      {
        title: "Not a job board.",
        body: "We don't hand you applications to sort. We do the sorting and the first conversations.",
      },
      {
        title: "Not a commission recruiter.",
        body: "No percentage of anyone's yearly pay, and no new fee every time you hire.",
      },
    ],
  },

  services: {
    eyebrow: "What we do",
    heading: "Hiring first, office help when you need it",
    body: [
      "Hiring and recruitment is our main service. We find, screen and line up field and office staff for one flat monthly fee, and you make every hiring decision.",
      "For owners who also need help running the office, we offer Outsourced Business Operations: customer calls, scheduling and dispatch, estimate follow-up and back-office admin, handled by our team as an ongoing monthly service, priced in a proposal based on the work you hand off.",
    ],
    link: { label: "Learn about Outsourced Business Operations", href: OPERATIONS_PATH },
  },

  jobSeekers: {
    heading: "Looking for work?",
    body: "We help local cleaning and trade companies hire. Apply once, free, in English or Spanish, and we'll reach out when a company near you is hiring for work that fits.",
    links: [
      { label: "Apply in English", href: "/jobs/" },
      { label: "Aplicar en español", href: "/es/trabajos/", lang: "es" },
    ],
  },

  founder: {
    heading: "Who's behind HireGladd",
    /** Replace with your real bio. While it's a placeholder, it's hidden on the live site. */
    name: "[YOUR NAME]",
    role: "[YOUR TITLE]",
    bio: "[YOUR BIO: a few sentences on who you are, your background, and why you started HireGladd.]",
  },

  cta: {
    heading: "Want a hiring team without hiring one?",
    body: "Book a short call. Tell us which roles you need to fill, and we'll tell you plainly how we'd fill them and what it costs.",
  },
};

export const contact = {
  seo: {
    title: "Book a call",
    description:
      "Book a short call with HireGladd. Tell us which roles you need to fill, and we'll tell you plainly how we'd fill them and what it costs.",
  },
  heading: "Book a call",
  intro:
    "Tell us a little about your company and who you need to hire, or what you'd like to hand off. We'll get back to you to set up a short call.",
  bookingHeading: "Rather pick a time yourself?",
  bookingBody: "Use our calendar to book a call directly.",
  bookingButton: "Open our calendar",
  jobSeeker: {
    before: "Looking for a job, not hiring?",
    link: "Apply here instead",
    after: "(English or Spanish).",
  },
  bookingPlaceholderNote:
    "Calendar booking link. Add your link in content/en/site.ts → site.bookingUrl. Hidden on the live site until filled.",
  form: {
    name: "Your name",
    company: "Company name",
    industry: "Industry",
    industryPrompt: "Choose one",
    industryOther: "Other",
    teamSize: "Team size",
    teamSizePrompt: "Choose one",
    teamSizes: ["1–7 people", "8–15 people", "16–30 people", "31 or more"],
    service: "What do you need help with?",
    servicePrompt: "Choose one",
    /** `key` is used by ?service= links (e.g. /contact/?service=operations) to preselect an option. */
    services: [
      { key: "hiring", label: "Hiring and recruitment" },
      { key: "operations", label: "Business operations" },
      { key: "both", label: "Both" },
    ],
    phone: "Phone",
    email: "Email",
    /** The last question changes with the service chosen above. Keys match `services`; "hiring" is also the default. */
    needs: {
      hiring: {
        label: "Which roles do you need to fill?",
        hint: "For example: two HVAC techs, night-shift cleaners, or a dispatcher.",
      },
      operations: {
        label: "What would you hand off first?",
        hint: "For example: following up on quotes, booking appointments, or chasing unpaid invoices.",
      },
      both: {
        label: "Which roles do you need to fill, and what would you hand off first?",
        hint: "For example: two night-shift cleaners, plus someone to follow up on quotes.",
      },
    } as Record<string, { label: string; hint: string }>,
    required: "Required",
    submit: "Send",
    sending: "Sending…",
    error: "Something went wrong and your message wasn't sent. Please try again.",
    privacyNote: "We only use your details to reply to you. See our",
    privacyLink: "privacy policy",
  },
};

export const thankYou = {
  seo: {
    title: "Thanks, we got it",
    description: "Thanks for reaching out to HireGladd.",
  },
  heading: "Thanks. We got your message.",
  body: "We'll get back to you soon to set up a short call.",
  bookingBody: "If you'd like to pick a time now, you can book directly on our calendar.",
  back: "Back to the homepage",
};

export const notFound = {
  heading: "We couldn't find that page.",
  body: "The page may have moved. Try the homepage or get in touch.",
  back: "Go to the homepage",
};

/** Outsourced Business Operations service page: /services/outsourced-business-operations/ */
export const operations = {
  path: OPERATIONS_PATH,
  name: "Outsourced Business Operations",
  seo: {
    title: "Outsourced Business Operations for Contractors",
    description:
      "Back-office outsourcing for contractors and service businesses: customer calls, scheduling and dispatch, estimate follow-up and admin work, handled inside your systems.",
  },
  hero: {
    eyebrow: "Outsourced Business Operations",
    headline: "Your office.",
    headlineAccent: "Our team.",
    subhead:
      "Running a business shouldn't mean spending your evenings answering emails, organizing schedules and chasing paperwork. HireGladd provides professional back-office and operational support, working within the systems your business already uses.",
    secondaryCta: "See what we handle",
    points: ["Managed monthly service", "Works in your systems", "English and Spanish"],
  },
  extension: {
    eyebrow: "How we're different",
    heading: "An extension of your business, not a virtual assistant service",
    body: [
      "Most virtual assistant services hand you a person and a task list. You still train them, check their work and figure out what to delegate.",
      "We work the other way around. We learn how your business runs, then take over the office work as part of your team: answering as your company, following your process and using your phone, email, CRM and job software. It's outsourced office management that fits the way you already work.",
    ],
    items: [
      {
        icon: "tools",
        title: "Your systems, not ours.",
        body: "We work in the phone, email, CRM and field service software you already use. Nothing new for your crews to learn.",
      },
      {
        icon: "clipboard",
        title: "Your process, written down.",
        body: "We document how you want calls, schedules and follow-ups handled, so the work is done the same way every time.",
      },
      {
        icon: "users",
        title: "A managed team.",
        body: "You work with a team that knows your business, managed by us, not one freelancer you have to supervise.",
      },
      {
        icon: "check",
        title: "You stay in charge.",
        body: "You set the priorities and make the business decisions. We keep the office work moving and keep you informed.",
      },
    ],
  },
  services: {
    id: "services",
    eyebrow: "What we handle",
    heading: "Contractor office support, from the first call to the final invoice",
    intro:
      "Our business operations outsourcing covers five areas. Most clients start with one or two and add more as the work grows.",
    groups: [
      {
        icon: "phone",
        title: "Customer Service",
        body: "Customers reach a real person who knows your business.",
        points: [
          "Inbound call handling",
          "Customer inquiries",
          "Appointment booking",
          "Email and text communications",
          "English and Spanish support",
        ],
      },
      {
        icon: "calendar",
        title: "Scheduling and Dispatch",
        body: "Outsourced scheduling and dispatch that keeps crews and techs where they need to be.",
        points: [
          "Crew scheduling",
          "Job coordination",
          "Calendar management",
          "Appointment reminders",
          "Field team communications",
        ],
      },
      {
        icon: "tag",
        title: "Sales and Estimate Support",
        body: "Leads get answered and open estimates get followed up.",
        points: [
          "Lead qualification",
          "Estimate preparation assistance",
          "Outstanding estimate follow-ups",
          "CRM management",
          "Customer reactivation",
        ],
      },
      {
        icon: "inbox",
        title: "Back-Office Administration",
        body: "The paperwork side of the business, kept current.",
        points: [
          "Invoice preparation",
          "Payment reminders",
          "Document management",
          "Customer records",
          "Job documentation",
          "Administrative reporting",
        ],
      },
      {
        icon: "wrench",
        title: "Operational Support",
        body: "The systems and processes behind the day-to-day work.",
        points: [
          "Workflow management",
          "Standard operating procedures",
          "Business software administration",
          "Operational reporting",
          "Process improvements",
        ],
      },
    ],
  },
  industries: {
    eyebrow: "Who it's for",
    heading: "Contractor administrative services for trade and service businesses",
    body: "We work with owner-operated trade and service companies, the same businesses we hire for. If your office work happens between job sites and after hours, we can help.",
    list: [
      { name: "Roofing", href: "/industries/roofing/" },
      { name: "HVAC", href: "/industries/hvac-plumbing-electrical/" },
      { name: "Plumbing", href: "/industries/hvac-plumbing-electrical/" },
      { name: "Electrical", href: "/industries/hvac-plumbing-electrical/" },
      { name: "Construction", href: "" },
      { name: "Landscaping", href: "" },
      { name: "Cleaning", href: "/industries/commercial-cleaning/" },
      { name: "Property maintenance", href: "" },
      { name: "Other trade and service businesses", href: "" },
    ],
  },
  howItWorks: {
    eyebrow: "How it works",
    heading: "A monthly service built around your workload",
    steps: [
      {
        title: "A short call.",
        body: "Tell us what's piling up in the office, which systems you use and when you need coverage.",
      },
      {
        title: "A tailored proposal.",
        body: "We put together a monthly plan based on the work you hand off, your volume and the hours you need covered.",
      },
      {
        title: "We get to work.",
        body: "We learn your process, set up inside your tools and take over the work, and we keep you posted on what's getting done.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    heading: "Priced for your business, not a one-size package",
    body: "Outsourced Business Operations is an ongoing managed monthly service. Every client gets a tailored proposal, so you pay for the work you actually hand off.",
    factorsHeading: "What shapes your proposal",
    factors: [
      "The tasks and services you want us to handle",
      "Your workload: call, job and estimate volume",
      "The hours and days you need covered",
      "Language needs, in English, Spanish or both",
      "The systems and software we'll work in",
    ],
    button: "Request a proposal",
  },
  hiring: {
    icon: "users",
    heading: "Need to hire, too?",
    body: "Hiring is our main service. If you'd rather build your own office team, or need field staff alongside office support, we can do both.",
    button: "See how hiring works",
    href: "/#hiring",
  },
  faq: {
    heading: "Business operations: common questions",
    items: [
      {
        q: "How is this different from a virtual assistant service?",
        a: "We don't hand you a person to manage. We learn how your business runs, document the process and handle the work as a managed team, inside your own phone, email and software.",
      },
      {
        q: "What contractor administrative services do you handle?",
        a: "Customer service, scheduling and dispatch, sales and estimate support, back-office administration and operational support. You choose which areas you want us to cover.",
      },
      {
        q: "How much does it cost?",
        a: "It's an ongoing monthly service. After a short call, we send a tailored proposal based on the work you hand off, your workload and the coverage you need.",
      },
      {
        q: "Do I need to switch software?",
        a: "No. We work within the systems you already use, such as your phone system, email, CRM and field service or job management software.",
      },
      {
        q: "Can you support Spanish-speaking customers and crews?",
        a: "Yes. We handle calls, texts and emails in English and Spanish.",
      },
      {
        q: "Can I use this and your hiring service together?",
        a: "Yes. Some owners hand us their office work and their open roles at the same time. Tell us what you need on the contact form and we'll cover both on one call.",
      },
    ],
  },
  cta: {
    heading: "Get your evenings back.",
    body: "Book a short call. Tell us what's piling up in the office, and we'll send you a proposal for handling it.",
  },
};
