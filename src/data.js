export const contactEmail = "pratyush.parida2024@nst.rishihood.edu.in";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Tools", href: "/tools" },
  { label: "Blogs", href: "/blog" },
];

export const profile = {
  name: "Pratyush Parida",
  image: "/assets/profile.jpeg",
  bio: "Full-stack developer building scalable web, mobile, and AI-powered products.",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pratyush-parida-552941264/?trk=public-profile-join-page",
    },
    { label: "GitHub", href: "https://github.com/MaverickP24" },
    { label: "LeetCode", href: "https://leetcode.com/u/pratyush_nst/" },
    { label: "Email", href: `mailto:${contactEmail}` },
  ],
};

export const stats = [
  { value: "+2", label: ["YEARS OF", "EXPERIENCE"] },
  { value: "+3", label: ["PROJECTS", "COMPLETED"] },
  { value: "+3", label: ["LIVE", "DEMOS"] },
];

export const skillCards = [
  {
    title: "FULL STACK, AI WORKFLOWS, BACKEND SYSTEMS",
    href: "/experience",
    tone: "orange",
    icon: "layers",
  },
  {
    title: "REACT NATIVE, FASTAPI, SUPABASE, MERN",
    href: "/projects",
    tone: "lime",
    icon: "layout",
  },
];

export const projects = [
  {
    title: "Kairo",
    type: "Social travel marketplace - React Native, Expo, Supabase",
    initials: "KR",
    color: "#ee7445",
    href: "https://www.kairolife.in/",
    repo: "https://github.com/MaverickP24/Kairo",
  },
  {
    title: "LoadGuard",
    type: "Exactly-once job queue - Python, FastAPI, SQLite",
    initials: "LG",
    color: "#c9ff4a",
    href: "https://loadguard.onrender.com/",
    repo: "https://github.com/MaverickP24/loadguard",
  },
  {
    title: "Apna Stays",
    type: "Hotel booking platform - React, Node, Express, MongoDB",
    initials: "AS",
    color: "#8f7cff",
    href: "https://hotel-booking-system-tawny.vercel.app/",
    repo: "https://github.com/MaverickP24/Hotel-Booking-System",
  },
];

export const experiences = [
  {
    title: "Kairo",
    description:
      "Built and led a full-stack social travel marketplace connecting travelers with organisers through reels, posts, stories, communities, direct messaging, package discovery, and booking management.",
    date: "Apr 2026 - Present",
    href: "https://www.kairolife.in/",
  },
  {
    title: "StudioSix",
    description:
      "Ran a digital experience agency delivering website development, website design, Meta and Google ads, social media, animated videos, and video editing for brands that needed stronger digital presence.",
    date: "2024 - Present",
    href: "https://www.studiosix.in/",
  },
];

export const tools = [
  {
    title: "React Native",
    type: "Mobile apps",
    image: "/assets/tools/react-native.svg",
    initials: "RN",
    accent: "#61dafb",
    href: "https://reactnative.dev/",
  },
  {
    title: "TypeScript",
    type: "Typed frontend",
    image: "/assets/tools/typescript.svg",
    initials: "TS",
    accent: "#3178c6",
    href: "https://www.typescriptlang.org/",
  },
  {
    title: "Supabase",
    type: "Auth and data",
    image: "/assets/tools/supabase.svg",
    initials: "SB",
    accent: "#3ecf8e",
    href: "https://supabase.com/",
  },
  {
    title: "FastAPI",
    type: "Python backend",
    image: "/assets/tools/fastapi.svg",
    initials: "FA",
    accent: "#009688",
    href: "https://fastapi.tiangolo.com/",
  },
  {
    title: "MERN",
    type: "Full-stack web",
    logos: [
      "/assets/tools/mongodb.svg",
      "/assets/tools/express.svg",
      "/assets/tools/react-native.svg",
      "/assets/tools/nodejs.svg",
    ],
    initials: "ME",
    accent: "#7bc96f",
    href: "https://www.mongodb.com/mern-stack",
  },
  {
    title: "Tailwind",
    type: "Responsive UI",
    image: "/assets/tools/tailwind.svg",
    initials: "TW",
    accent: "#38bdf8",
    href: "https://tailwindcss.com/",
  },
];

export const articles = [
  {
    slug: "building-kairo-social-travel-marketplace",
    title: "Building Kairo: A Social Travel Marketplace",
    date: "May 20, 2026",
    read: "7min read",
    image: "/assets/blog/starting-web-design.jpg",
    summary:
      "Notes on designing a mobile-first travel product with social feeds, communities, real-time data, and booking workflows.",
    sections: [
      {
        heading: "Why Kairo needed a product system",
        body: [
          "Kairo combines social content and travel commerce, so the core challenge is making discovery, trust, and booking feel like one flow. The app needs reels, posts, stories, communities, package browsing, and organiser tools without making the interface feel overloaded.",
          "The product system starts with repeatable entities: users, organisers, packages, batches, bookings, posts, reels, stories, communities, and messages. Once those models are stable, the UI can stay consistent across feeds, detail pages, dashboards, and chat surfaces.",
        ],
      },
      {
        heading: "Stack decisions",
        body: [
          "React Native and Expo keep the mobile experience fast to iterate on, while TypeScript helps protect the larger data surface from silent shape errors. Supabase handles authentication and relational data, with PostgreSQL giving the marketplace side enough structure for booking and package relationships.",
          "The important part is not just choosing tools. It is defining boundaries between social features, booking flows, organiser dashboards, and real-time messaging so each feature can evolve without breaking the others.",
        ],
      },
    ],
  },
  {
    slug: "exactly-once-processing-with-fastapi",
    title: "Exactly-Once Job Processing with FastAPI",
    date: "May 12, 2026",
    read: "6min read",
    image: "/assets/blog/landing-page.jpg",
    summary:
      "How LoadGuard handles high-concurrency job intake with backpressure, retries, crash recovery, and a persistent queue.",
    sections: [
      {
        heading: "The real problem",
        body: [
          "A load spike handler is not only about accepting requests quickly. The hard part is guaranteeing that each accepted job is processed once, recovered after crashes, retried safely, and never allowed to overload the worker pool.",
          "LoadGuard uses a persistent queue, SQL transactions, idempotent intake, a token bucket, and a backpressure controller so the system can degrade predictably instead of failing randomly under pressure.",
        ],
      },
      {
        heading: "What makes it production-grade",
        body: [
          "The core mechanics are atomic dequeue, exponential backoff retries, a dead letter queue, stale job detection, and a dashboard that shows queue health in real time. These pieces are small individually, but together they make the system understandable during failure.",
        ],
      },
    ],
  },
  {
    slug: "practical-ai-in-fullstack-products",
    title: "Practical AI in Full-Stack Products",
    date: "May 4, 2026",
    read: "5min read",
    image: "/assets/blog/designers-future.jpg",
    summary:
      "A pragmatic way to add LLM workflows to real products without turning the codebase into prompt glue.",
    sections: [
      {
        heading: "AI should sit behind product boundaries",
        body: [
          "LLM features work best when they are treated like product capabilities, not shortcuts around engineering. Inputs need validation, prompts need versioning, outputs need parsing, and every AI call should have a fallback path that protects the user experience.",
          "For full-stack products, the useful pattern is to wrap AI inside services with clear contracts. The frontend should not care how an answer was generated. It should receive typed data, loading states, and errors it can render safely.",
        ],
      },
      {
        heading: "Where AI helps most",
        body: [
          "AI is strongest in workflows that involve summarization, classification, extraction, recommendation, and assisted creation. It is weakest when teams expect it to replace domain modeling, authorization, data quality, or basic backend reliability.",
        ],
      },
    ],
  },
  {
    slug: "mern-booking-platform-lessons",
    title: "Lessons from Building a MERN Booking Platform",
    date: "Apr 24, 2026",
    read: "5min read",
    image: "/assets/blog/navigation-component.jpg",
    summary:
      "What Apna Stays taught me about auth, owner workflows, booking state, filters, and responsive UI.",
    sections: [
      {
        heading: "Booking apps are state machines",
        body: [
          "A hotel booking system looks simple until rooms, dates, owners, users, cancellations, and permissions start interacting. The frontend needs clear states, and the backend needs APIs that do not allow invalid transitions.",
          "JWT authentication, role-based access, Mongoose models, and focused Express routes help keep responsibilities clear. The UI then becomes easier to reason about because each screen maps to a small set of allowed actions.",
        ],
      },
    ],
  },
  {
    slug: "designing-mobile-first-fullstack-apps",
    title: "Designing Mobile-First Full-Stack Apps",
    date: "Apr 16, 2026",
    read: "4min read",
    image: "/assets/blog/design-portfolio.jpg",
    summary:
      "How I think about responsive UI, API shape, and performance when the primary user experience starts on mobile.",
    sections: [
      {
        heading: "Mobile-first is an architecture decision",
        body: [
          "Mobile-first design is not only about smaller screens. It affects API payload size, loading states, navigation depth, image strategy, offline tolerance, and how much context a user can understand in one view.",
          "The best mobile experiences come from tight product scope, predictable data fetching, and UI components that keep repeated actions fast. That discipline also improves the desktop experience because the product model becomes cleaner.",
        ],
      },
    ],
  },
];
