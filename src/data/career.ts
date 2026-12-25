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
  updatedAt: "2026-12-24",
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
      start: "Sep 2026",
      end: "Now",
      note: "Built and shipped a web and Android app that helps Wi-Fi hotspot and small internet-provider businesses set up, monitor, and run their MikroTik networks.",
      bullets: {
        platform:
          "Built and launched WispKit solo: a Node.js server, Next.js dashboard, Electron Mac app, and React Native Android app with vouchers, online payments, and email/Telegram outage alerts, self-hosted on Linux with Docker.",
        networking:
          "Built a WireGuard hub on Linux that every router dials out to (with an SSTP fallback for older routers), so one-click MikroTik setup and remote management work on Starlink or mobile internet with no fixed IP.",
        agent:
          "Built an AI agent inside WispKit that diagnoses routers with eleven server-side checks, reads stored logs, and chats on web and Telegram; any tool that changes a router waits for the owner to tap Approve.",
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
      note: "Built agentic AI features, desktop app features, and backend services for an enterprise AI agent used inside Slack and Microsoft Teams.",
      bullets: {
        attachments:
          "Taught the production AI agent to read and act on email attachments (PDFs, images, meeting invites) in Slack and Microsoft Teams, automating multi-step admin tasks for enterprise users.",
        reliability:
          "Made the AI agent more reliable by adding failure monitoring, integration tests, and replay tests that recreate past failures, so bugs were caught before customers hit them.",
        desktop:
          "Built the desktop chat and conversation screens connected to the backend and AI agent, so users could run multi-step AI tasks from one app.",
        sessions:
          "Built device management end to end (settings screen and backend) so users can see their signed-in devices and sign out of one or all of them remotely.",
      },
    },
    {
      id: "genztechies",
      role: "Software Engineering Lead",
      company: "GenzTechies",
      href: "https://genztechies.com",
      start: "Jul 2022",
      end: "Dec 2025",
      note: "Built and maintained full-stack community web applications with Next.js and PostgreSQL, mentored engineers, and co-organized hackathons.",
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
      start: "Jul 2022",
      end: "2025",
      note: "Owned the customer web app for a cloud hosting platform, including sign-in, form validation, and GitHub/Google/Firebase integrations.",
      bullets: {
        delivery:
          "Owned the customer-facing web application for a cloud hosting platform in Next.js and TypeScript, streamlining project onboarding, deployment dashboards, and developer workflows.",
        integrations:
          "Built sign-in, form validation, and GitHub/Google/Firebase integrations so developers could deploy straight from their repositories.",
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
          "Built React Native and Expo shopping flows for finding stores, brand wallets, and loyalty rewards, with every store's products and balances in one app.",
        web:
          "Built the companion Next.js and TypeScript web app on PostgreSQL/Supabase, with the same features as the mobile app.",
      },
    },
    {
      id: "terrahaptix",
      role: "Hardware Engineering Intern (Industrial Training)",
      company: "Terrahaptix",
      href: "https://terrahaptix.com",
      start: "Sep 2024",
      end: "Dec 2024",
      note: "Student industrial training placement (SIWES) for my Computer Science degree, assembling, testing, and maintaining autonomous drones.",
      bullets: {
        hardware:
          "Assembled, tested, and maintained autonomous drones alongside the hardware engineering team during a student industrial training (SIWES) placement.",
      },
    },
    {
      id: "chimoney",
      role: "Full-Stack Developer",
      company: "Chimoney",
      href: "https://chimoney.io",
      start: "Mar 2024",
      end: "Jun 2024",
      note: "Shipped payments, wallets, and global payout features across Chimoney's mobile and web apps.",
      bullets: {
        payments:
          "Shipped payments, digital wallet, and global payout features across Chimoney's mobile and web apps.",
        collaboration:
          "Released regular payment improvements across web and mobile, working closely with backend and product engineers.",
      },
    },
    {
      id: "goalr",
      role: "Mobile Engineer",
      company: "Goalr",
      href: "https://goalr.world",
      start: "Jul 2023",
      end: "Mar 2024",
      note: "Sole mobile engineer: built the fitness app, connected it to health and fitness trackers, and handled iOS/Android releases.",
      bullets: {
        delivery:
          "Built and released Goalr's React Native and Expo fitness app solo to the App Store and Google Play on a tight launch timeline.",
        integrations:
          "Connected Apple Health, Strava, Garmin, and Google Fit so walks, runs, and rides from any device showed up in one activity feed.",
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
      note: "Sole mobile engineer behind a rewards and payments app shipped to iOS and Android; also built web features and payment and crypto-swap integrations.",
      bullets: {
        delivery:
          "Built and shipped a rewards and payments app from scratch to iOS and Android using React Native, Expo, and TypeScript (the app later became Chimoney's).",
        security:
          "Built wallets, Face ID/fingerprint sign-in, secure storage, push notifications, and instant app updates that skip app-store review.",
        integrations:
          "Built web features and integrations for payments, instant crypto swaps, and sending money abroad by email or phone number.",
      },
    },
    {
      id: "figorr",
      role: "Mobile Engineer",
      company: "Figorr",
      start: "Mar 2023",
      end: "Jun 2023",
      note: "Sole mobile engineer on an app for monitoring IoT devices, with live device updates, alarms, and dispatch flows.",
      bullets: {
        delivery:
          "Built Figorr's React Native and Expo Router IoT monitoring app solo: auth, dashboard, devices, device groups, alarms, and dispatch flows.",
        realtime:
          "Shipped live device updates, push notifications, maps, and sensor charts, then fixed crashes and failing tests before launch.",
      },
    },
    {
      id: "earlybean",
      role: "Mobile Engineer",
      company: "EarlyBean",
      start: "Sep 2022",
      end: "Mar 2023",
      note: "Sole mobile engineer for a family finance app that teaches children money habits.",
      bullets: {
        delivery:
          "Built the mobile app solo for a family finance app that teaches kids about money: parent/child sign-up, savings goals, wallet, earning money for tasks, and in-app courses.",
        security:
          "Built PIN and Face ID/fingerprint sign-in, secure storage, password/PIN reset, and instant app updates with React Native and Expo.",
      },
    },
    {
      id: "cykmore",
      role: "Web Software Engineer",
      company: "Cykmore",
      start: "Oct 2022",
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
      when: "Sep 2026 – Present",
      blurb:
        "Web and Android app that helps Wi-Fi hotspot and small internet-provider businesses set up, monitor, and get paid on their MikroTik networks.",
      stack: [
        "TypeScript",
        "Next.js",
        "React Native",
        "Expo",
        "Node.js",
        "PostgreSQL",
        "Electron",
        "WireGuard",
        "MikroTik RouterOS",
        "Vercel AI SDK",
        "Telegram API",
      ],
      story: [
        {
          label: "Problem",
          text: "Wi-Fi hotspot and small ISP operators set up MikroTik routers by hand, and many run on Starlink or mobile internet with no fixed IP address, so managing routers remotely, billing customers, and reacting to outages is slow and painful.",
        },
        {
          label: "Architecture",
          text: "One platform across a web dashboard, an Electron Mac app, and an Android app: automatic router setup, a self-hosted WireGuard network for remote management without a fixed IP, printable voucher batches, online payments, instant email/Telegram alerts when an access point goes down, and an AI agent that diagnoses routers and asks before changing anything.",
        },
        {
          label: "Key tradeoff",
          text: "Had each router dial out over WireGuard to a hub WispKit runs and watches by handshake (SSTP for routers too old for WireGuard), instead of asking operators to buy static IPs or set up VPNs themselves. Onboarding is far easier, and it keeps working on cellular and Starlink connections.",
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
        "Agentic AI assistant that handles admin work for enterprise teams inside Slack, Microsoft Teams, and a desktop app.",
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
          text: "The AI agent struggled with messy real-world inputs like PDF, image, and calendar-invite attachments in Slack and Teams, and when it failed, it often failed quietly.",
        },
        {
          label: "Architecture",
          text: "Extended the agent to read PDFs, images, and meeting invites in Slack and Teams; built the desktop chat screens on top of the backend; and shipped device management with remote sign-out.",
        },
        {
          label: "Key tradeoff",
          text: "Spent time on monitoring and tests, not just features: failure tracking, integration tests, and replay tests that recreate an agent failure exactly, so unpredictable AI bugs could be reproduced and fixed before they reached customers.",
        },
        {
          label: "Shipped",
          text: "Desktop features, device security, and more reliable AI-agent workflows used by 300+ firms at levenza.com.",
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
          text: "Payments and rewards apps that move money across borders must keep users' money safe, pay out reliably by email, phone, or crypto, and still ship fixes fast.",
        },
        {
          label: "Architecture",
          text: "Built Scrim's mobile app from scratch to iOS and Android release (wallets, Face ID/fingerprint sign-in, secure storage, push notifications, instant app updates) plus web features and payment and crypto-swap integrations; later shipped wallet and global payout features across web and mobile at Chimoney.",
        },
        {
          label: "Key tradeoff",
          text: "Chose Expo with instant app updates so urgent payment fixes reached users the same day, instead of waiting days for app-store review.",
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
      when: "Sep 2026 – Present",
      blurb:
        "Cross-platform SaaS and Android app that automates MikroTik router setup, remote management, voucher billing, and outage alerts for Wi-Fi hotspot businesses.",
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
