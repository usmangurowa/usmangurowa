export type LinkKind = "web" | "appstore" | "playstore" | "github" | "video";
export type ProjectLink = { label: string; href: string; kind: LinkKind };

export type CaseStudy = {
  id: string;
  name: string;
  category: string;
  when: string;
  blurb: string;
  stack: string[];
  story: { label: string; text: string }[];
  demoUrl?: string;
  links: ProjectLink[];
};

export type Project = {
  id: string;
  name: string;
  when: string;
  blurb: string;
  stack: string[];
  links: ProjectLink[];
  story?: { label: string; text: string }[];
};

export type CareerJob = {
  id: string;
  role: string;
  company: string;
  href?: string;
  start: string;
  end: string;
  note?: string;
  bullets: Record<string, string>;
};

// Canonical career data shared across the portfolio, llms.txt, and 1-page ATS PDFs.
export const career = {
  updatedAt: "2026-12-16",
  name: "Usman Hassan",
  handle: "usmangurowa",
  url: "https://usmangurowa.dev",
  location: "Abuja, Nigeria (Remote · EMEA/Global)",
  locationShort: "Abuja, Nigeria",
  email: "hello@usmangurowa.dev",
  phone: "+234 813 922 3164",
  socials: {
    x: "https://x.com/usmangurowa",
    github: "https://github.com/usmangurowa",
    linkedin: "https://linkedin.com/in/usmangurowa",
  },
  work: [
    {
      id: "wispkit",
      role: "Founder & Full-Stack Engineer",
      company: "WispKit",
      href: "https://wispkit.io",
      start: "2026",
      end: "Now",
      note: "Architected and shipped a cross-platform SaaS and Android app for setting up, monitoring, and operating Wi-Fi hotspot and WISP businesses on MikroTik routers.",
      bullets: {
        platform:
          "Architected and launched WispKit across web, mobile, and desktop with TypeScript, Next.js, React Native, and Expo, unifying MikroTik hotspot and WISP operations in one platform.",
        networking:
          "Engineered automated RouterOS provisioning, NAT/Starlink-tolerant remote router management without public IPs, printable voucher batches, online payment flows, and email/Telegram outage alerts.",
        mobile:
          "Built and shipped the WispKit Android app on Google Play with React Native and Expo so operators can manage routers, hotspots, vouchers, and customer usage from the field.",
      },
    },
    {
      id: "levenza",
      role: "Software Engineer",
      company: "Levenza",
      href: "https://levenza.com/",
      start: "Mar 2025",
      end: "Dec 2026",
      note: "Engineered desktop interfaces, backend services, and AI-agent workflows for an administrative automation platform spanning Slack, Microsoft Teams, and multi-device session security.",
      bullets: {
        attachments:
          "Extended production AI-agent workflows to ingest and process email attachments (PDFs, images, meeting invitations) across Slack and Microsoft Teams integrations, automating multi-step admin tasks.",
        reliability:
          "Hardened AI-agent production reliability by shipping structured failure telemetry, integration test suites, and deterministic workflow-replay coverage to surface and reproduce regressions early.",
        desktop:
          "Built interactive desktop conversational and thread-management surfaces wired to backend APIs and agent workflows, unifying multi-step AI execution in a single client.",
        sessions:
          "Implemented full-stack device-session management across settings UI and backend APIs with individual and bulk remote sign-out to tighten multi-device account security.",
      },
    },
    {
      id: "genztechies",
      role: "Software Engineering Lead",
      company: "GenzTechies",
      href: "https://genztechies.com",
      start: "Aug 2022",
      end: "Now",
      note: "Build and maintain full-stack community web applications with Next.js and PostgreSQL, mentor engineers, and co-organize hackathons.",
      bullets: {
        delivery:
          "Built and maintained full-stack community web applications in Next.js, TypeScript, Prisma, and PostgreSQL while mentoring junior engineers and co-organizing annual hackathons.",
        leadership:
          "Mentored developers and co-organized three community hackathons, guiding teams from architecture decisions to live demos.",
      },
    },
    {
      id: "brimble",
      role: "Software Engineer",
      company: "Brimble",
      href: "https://brimble.io",
      start: "Aug 2022",
      end: "Early 2025",
      note: "Owned customer-facing web application architecture for a cloud hosting platform, including authentication, validation, and GitHub/Google/Firebase integrations.",
      bullets: {
        delivery:
          "Owned the customer-facing web application for a cloud hosting platform in Next.js and TypeScript, streamlining project onboarding, deployment dashboards, and developer workflows.",
        integrations:
          "Engineered authentication, schema validation, and OAuth/service integrations with GitHub, Google, and Firebase to enable direct repository deployments.",
      },
    },
    {
      id: "yusra",
      role: "Software Engineer",
      company: "Yusra",
      href: "https://yusra.app",
      start: "Mar 2024",
      end: "Dec 2024",
      note: "Built and shipped the full-stack mobile and web applications for a brand-wallet shopping and rewards platform using React Native, Next.js, and Supabase.",
      bullets: {
        fullstack:
          "Built and shipped mobile and web applications for a brand-wallet shopping and rewards product end to end using React Native, Expo, Next.js, TypeScript, PostgreSQL, and Supabase.",
        mobile:
          "Engineered React Native and Expo shopping flows covering store discovery, brand wallets, and loyalty rewards, unifying merchant catalogs and balances in one app.",
        web:
          "Built the companion Next.js and TypeScript web application alongside PostgreSQL/Supabase data models to maintain feature parity across platforms.",
      },
    },
    {
      id: "terrahaptix",
      role: "Hardware Engineering Intern",
      company: "Terrahaptix",
      href: "https://terrahaptix.com",
      start: "Sep 2024",
      end: "Dec 2024",
      note: "Assembled, tested, and maintained autonomous drones during a hardware engineering internship.",
      bullets: {
        hardware:
          "Assembled, tested, and maintained autonomous drones during a hardware engineering internship.",
      },
    },
    {
      id: "chimoney",
      role: "Full-Stack Developer",
      company: "Chimoney",
      href: "https://chimoney.io",
      start: "Mar 2024",
      end: "Jun 2024",
      note: "Shipped payments, wallets, and global payout features across Chimoney's mobile and web products in an agile engineering team.",
      bullets: {
        payments:
          "Shipped multi-channel payments, digital wallet, and global payout features across mobile and web apps within an agile product engineering team.",
        collaboration:
          "Delivered iterative payment-flow releases across web and mobile clients in close coordination with backend and product engineers.",
      },
    },
    {
      id: "goalr",
      role: "Mobile Engineer",
      company: "Goalr",
      href: "https://goalr.world",
      start: "Jul 2023",
      end: "Mar 2024",
      note: "Sole mobile engineer responsible for architecture, multi-provider health integrations, and iOS/Android releases.",
      bullets: {
        delivery:
          "Architected, built, and released Goalr's React Native and Expo fitness app solo to the App Store and Google Play on a tight launch timeline.",
        integrations:
          "Integrated Apple Health, Strava, Garmin, and Google Fit data pipelines to normalize walks, runs, and rides into one unified activity ledger.",
      },
    },
    {
      id: "aviato",
      role: "Backend Engineer",
      company: "Aviato",
      start: "2023",
      end: "2024",
      bullets: {},
    },
    {
      id: "scrim",
      role: "Mobile & Full-Stack Engineer",
      company: "Scrim",
      href: "https://play.google.com/store/apps/details?id=com.usescrim.app",
      start: "2022",
      end: "2023",
      note: "Sole mobile engineer behind a rewards and payments app shipped to iOS and Android; also built web features and payment/swap API integrations.",
      bullets: {
        delivery:
          "Architected and shipped a rewards and payments app from zero to iOS and Android release using React Native, Expo, and TypeScript (listing later transitioned to Chimoney).",
        security:
          "Implemented wallets, biometric authentication, encrypted secure storage, push notifications, and Expo OTA updates for reliable payment releases.",
        integrations:
          "Built web product features and API integrations powering payments, instant crypto swaps, and cross-border email/phone transfers.",
      },
    },
    {
      id: "earlybean",
      role: "Mobile Engineer",
      company: "EarlyBean",
      start: "Aug 2022",
      end: "Mar 2023",
      note: "Sole mobile engineer for a family finance app teaching children money habits, owning client architecture and business logic.",
      bullets: {
        delivery:
          "Built the mobile client architecture and core business logic solo for a family finance and money-learning app.",
      },
    },
    {
      id: "cykmore",
      role: "Web Software Engineer",
      company: "Cykmore",
      start: "Aug 2022",
      end: "Jan 2023",
      note: "Shipped Vue.js and Nuxt.js web features for recruitment software alongside a cross-functional engineering team.",
      bullets: {
        web: "Built production web application features with Vue.js and Nuxt.js for a recruitment technology platform.",
      },
    },
    {
      id: "buildbrothers",
      role: "Software Engineer Intern",
      company: "BuildBrothers",
      href: "https://buildbrothers.com",
      start: "2021",
      end: "2022",
      note: "Started shipping production web apps at BuildSpace hub, including the WhoDeySell local marketplace.",
      bullets: {
        delivery:
          "Built production web applications at BuildSpace hub, including WhoDeySell, a local marketplace with price discovery and item swapping.",
      },
    },
  ] satisfies CareerJob[],

  // Top 3 heavy-hitter case studies for the 30-second portfolio audit.
  caseStudies: [
    {
      id: "wispkit",
      name: "WispKit",
      category: "Live SaaS & Mobile Product",
      when: "2026 – Present",
      blurb:
        "End-to-end SaaS platform and Android app for provisioning, monitoring, and monetizing MikroTik Wi-Fi hotspot and WISP networks.",
      stack: [
        "TypeScript",
        "Next.js",
        "React Native",
        "Expo",
        "Node.js",
        "PostgreSQL",
        "MikroTik RouterOS",
        "Telegram API",
      ],
      story: [
        {
          label: "Problem",
          text: "WISP and hotspot operators rely on brittle manual MikroTik RouterOS setups and operate behind CGNAT or Starlink without static public IPs, making remote management, billing, and outage response painful.",
        },
        {
          label: "Architecture",
          text: "Designed automated RouterOS provisioning, NAT-tolerant remote router management without public IPs, printable voucher batch pipelines, online payment flows, and real-time email/Telegram access-point alerting across web, mobile, and desktop.",
        },
        {
          label: "Key tradeoff",
          text: "Built outbound NAT-traversal management instead of requiring per-router static IPs or manual VPN tunnels—drastically lowering operator onboarding friction while staying resilient across cellular and Starlink uplinks.",
        },
        {
          label: "Shipped",
          text: "Live in production at wispkit.io and published on Google Play; owned solo from database schema and router automation to mobile release.",
        },
      ],
      links: [
        { label: "wispkit.io", href: "https://wispkit.io", kind: "web" },
        {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=io.wispkit.app",
          kind: "playstore",
        },
      ],
    },
    {
      id: "levenza",
      name: "Levenza",
      category: "AI Agent Systems & Reliability",
      when: "Mar 2025 – Dec 2026",
      blurb:
        "Production AI platform automating administrative workflows across desktop clients, backend services, and Slack/Microsoft Teams integrations.",
      stack: [
        "TypeScript",
        "React",
        "Node.js",
        "PostgreSQL",
        "AI Agent Workflows",
        "Slack & Teams APIs",
      ],
      story: [
        {
          label: "Problem",
          text: "Administrative AI agents break silently when workflows encounter unstructured email attachments (PDFs, images, calendar invites) across Slack and Teams, or when multi-device sessions drift out of sync.",
        },
        {
          label: "Architecture",
          text: "Extended backend AI-agent pipelines to ingest and process PDFs, images, and meeting invitations across Slack and Microsoft Teams; built interactive desktop chat/conversation surfaces connected to backend APIs; shipped full-stack device-session management with single and bulk sign-out.",
        },
        {
          label: "Key tradeoff",
          text: "Invested in structured failure telemetry, integration tests, and deterministic workflow-replay coverage alongside feature shipping so non-deterministic agent failures could be reproduced and fixed before impacting customer workspaces.",
        },
        {
          label: "Shipped",
          text: "Production desktop surfaces, session-security APIs, and observable AI-agent workflows at levenza.com.",
        },
      ],
      links: [{ label: "levenza.com", href: "https://levenza.com/", kind: "web" }],
    },
    {
      id: "scrim-chimoney",
      name: "Scrim & Chimoney",
      category: "Fintech Payments & Wallets",
      when: "2022 – 2024",
      blurb:
        "High-trust consumer and business payment apps spanning wallets, biometric security, crypto swaps, and global transfers across iOS, Android, and web.",
      stack: [
        "TypeScript",
        "React Native",
        "Expo",
        "React",
        "Firebase",
        "Reanimated",
        "Payments & Wallet APIs",
      ],
      story: [
        {
          label: "Problem",
          text: "Cross-border payments and rewards apps demand airtight device security, dependable multi-channel payouts (email, phone, crypto), and rapid iteration without compromising wallet integrity.",
        },
        {
          label: "Architecture",
          text: "Engineered Scrim's mobile app from zero to iOS and Android release—building wallet flows, biometric auth, encrypted secure storage, push notifications, and OTA updates—plus web features and payment/swap API integrations; subsequently shipped wallet and global payout features across web and mobile at Chimoney.",
        },
        {
          label: "Key tradeoff",
          text: "Standardized on Expo with native biometric/secure-storage primitives and OTA updates so critical payment UX fixes could ship immediately without multi-day app-store review bottlenecks.",
        },
        {
          label: "Shipped",
          text: "Released to iOS and Android; Scrim's Google Play listing transitioned directly into the Chimoney app.",
        },
      ],
      links: [
        { label: "chimoney.io", href: "https://chimoney.io", kind: "web" },
        {
          label: "Google Play (Scrim → Chimoney)",
          href: "https://play.google.com/store/apps/details?id=com.usescrim.app",
          kind: "playstore",
        },
      ],
    },
  ] satisfies CaseStudy[],

  projects: [
    {
      id: "wispkit",
      name: "WispKit",
      when: "2026 – Present",
      blurb:
        "Cross-platform SaaS and Android app for automated MikroTik RouterOS provisioning, NAT-tolerant remote management, voucher billing, and outage alerts.",
      stack: ["TypeScript", "Next.js", "React Native", "Expo", "MikroTik RouterOS"],
      links: [
        { label: "wispkit.io", href: "https://wispkit.io", kind: "web" },
        {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=io.wispkit.app",
          kind: "playstore",
        },
      ],
    },
    {
      id: "silo",
      name: "Silo",
      when: "2025 – 2026",
      blurb:
        "Mobile-first personal finance product with transaction intelligence, fund locking, group savings, and bill splitting.",
      stack: ["TypeScript", "React Native", "Expo", "Zustand", "Tailwind CSS"],
      links: [{ label: "silo.ng", href: "https://silo.ng", kind: "web" }],
    },
    {
      id: "kodo",
      name: "Kodo",
      when: "2025 – 2026",
      blurb:
        "Developer productivity and coding-session tracking platform spanning mobile, web, and IDE extensions.",
      stack: ["TypeScript", "Next.js", "React Native", "Expo"],
      links: [{ label: "kodo.codes", href: "https://kodo.codes", kind: "web" }],
    },
    {
      id: "yusra",
      name: "Yusra",
      when: "2024",
      blurb:
        "Full-stack brand-wallet shopping and rewards platform shipped across React Native, Next.js, and Supabase.",
      stack: ["TypeScript", "React Native", "Expo", "Next.js", "PostgreSQL", "Supabase"],
      links: [{ label: "yusra.app", href: "https://yusra.app", kind: "web" }],
    },
    {
      id: "goalr",
      name: "Goalr",
      when: "2023 – 2024",
      blurb:
        "Fitness app syncing Apple Health, Strava, Garmin, and Google Fit across walks, runs, and rides; built and shipped solo to iOS and Android.",
      stack: ["TypeScript", "React Native", "Expo"],
      links: [
        { label: "goalr.world", href: "https://goalr.world", kind: "web" },
        {
          label: "App Store",
          href: "https://apps.apple.com/us/app/goalr-walk-run-ride-earn/id6465899289",
          kind: "appstore",
        },
        {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.goalr",
          kind: "playstore",
        },
      ],
    },
    {
      id: "scrim",
      name: "Scrim",
      when: "2022 – 2023",
      blurb:
        "Rewards and payments app for spend rewards, crypto swaps, and global transfers via email or phone; built solo to iOS and Android release.",
      stack: ["TypeScript", "React Native", "Expo", "Firebase", "Reanimated"],
      links: [
        {
          label: "Google Play (now Chimoney)",
          href: "https://play.google.com/store/apps/details?id=com.usescrim.app",
          kind: "playstore",
        },
      ],
    },
    {
      id: "brimble",
      name: "Brimble",
      when: "2022 – 2025",
      blurb:
        "Cloud hosting platform for deploying modern web apps with GitHub, Google, and Firebase integrations.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
      links: [{ label: "brimble.io", href: "https://brimble.io", kind: "web" }],
    },
    {
      id: "genztechies",
      name: "GenzTechies",
      when: "2023",
      blurb: "Full-stack community web platform for young technologists across Africa.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
      links: [{ label: "genztechies.com", href: "https://genztechies.com", kind: "web" }],
    },
    {
      id: "penter",
      name: "Penter",
      when: "2023 – 2024",
      blurb:
        "Data-driven design generator turning CSV and JSON datasets into dynamic visual templates.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
      links: [{ label: "penter.xyz", href: "https://penter.xyz", kind: "web" }],
    },
    {
      id: "whodeysell",
      name: "WhoDeySell",
      when: "2021 – 2022",
      blurb:
        "Local marketplace featuring price discovery and Swap-It item trading, built at BuildBrothers.",
      stack: ["React", "Next.js", "JavaScript"],
      links: [{ label: "whodeysell.com.ng", href: "https://whodeysell.com.ng", kind: "web" }],
    },
  ] satisfies Project[],

  education: [
    {
      name: "B.Sc. Computer Science",
      detail: "Taraba State University",
      href: "https://tsuniversity.edu.ng",
      start: "2022",
      end: "2025",
    },
    {
      name: "Diploma in Computer Science",
      detail: "NACEST",
      start: "2018",
      end: "2021",
      note: "Nigerian Army College of Environmental Science and Technology.",
    },
  ],
  award:
    "1st place, GenzTechies Hackfest (Jul 2022) with SafePal, a consent-based location-tracking missing-person app; core organizer of subsequent GenzTechies hackathons (2023 – Present).",
};
