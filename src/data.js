// Subtopic ids are `${prefix}-${n}` in order. Existing ids (from v1) stay first so saved progress keeps working.
const st = (prefix, labels) => labels.map((label, i) => ({ id: `${prefix}-${i + 1}`, label }));

export const PHASES = [
  { n: 1, title: 'Phase 1: Foundations & Core Web', short: 'Foundations' },
  { n: 2, title: 'Phase 2: Modern Front-End, TypeScript & Mobile', short: 'Front-End & Mobile' },
  { n: 3, title: 'Phase 3: Back-End Engineering & Data', short: 'Back-End & Data' },
  { n: 4, title: 'Phase 4: APIs, Integration & Microservices', short: 'APIs & Microservices' },
  { n: 5, title: 'Phase 5: Containers, Cloud, CI/CD & Operations', short: 'Cloud & DevOps' },
  { n: 6, title: 'Phase 6: Quality, Architecture & System Design', short: 'Architecture' },
  { n: 7, title: 'Phase 7: Telecom Domain & Senior Leadership', short: 'Domain & Leadership' },
  { n: 8, title: 'Phase 8: Portfolio, Job Hunt & Interviews', short: 'Job Hunt' }
];

export const CATEGORIES = ['Frontend', 'Backend', 'Database', 'DevOps/Cloud', 'Architecture/Senior', 'Career'];

const phaseTitle = n => PHASES.find(p => p.n === n).title;

export const getRoadmapData = (tracks) => {
  const isJava = tracks.be.includes('Java');
  const nodes = [
    // ───────────── PHASE 1 ─────────────
    {
      id: 'p1-git-linux', phase: 1, title: 'Git Version Control & Linux CLI', category: 'DevOps/Cloud', duration: '2 Weeks',
      summary: 'Master version control workflows, terminal proficiency, and shell automation required in high-scale engineering environments.',
      learningObjectives: [
        'Master advanced Git operations: interactive rebase, cherry-pick, stash, bisect, and submodules',
        'Implement industry-standard branching strategies: Trunk-Based Development vs GitFlow',
        'Gain fluency in Linux CLI navigation, process management, bash scripting, and environment isolation'
      ],
      subtopics: st('git', [
        'Git Interactive Rebasing, Cherry-Picking & Reflog',
        'Trunk-Based Development & Feature Toggles',
        'Linux Bash Scripting, Streams & Environment Vars',
        'SSH Key Pairs, GPG Commit Signing & Security',
        'Pull Request Workflow, Code Owners & Merge Strategies (squash/rebase/merge)',
        'Linux Processes, Permissions, systemd & Log Inspection (grep, awk, journalctl)'
      ]),
      interviewQuestions: [
        'Rebase vs merge: when would you use each on a shared branch?',
        'How do you find the commit that introduced a bug in 500 commits?',
        'A process is eating 100% CPU on a Linux server. Walk me through how you investigate.'
      ],
      milestoneProject: { title: 'Automated CI Repository Auditor CLI', description: 'Build a Linux shell script that audits git history, checks branch protection standards, verifies commit signatures, and exports a markdown report.' },
      resources: [
        { title: 'The Odin Project: Git & Command Line', type: 'Interactive Course', url: 'https://www.theodinproject.com/paths/foundations/courses/foundations', description: 'Hands-on foundational web development and terminal mastery.' },
        { title: 'Pro Git Book (Official)', type: 'Book/Guide', url: 'https://git-scm.com/book/en/v2', description: 'Comprehensive reference for Git architecture and advanced commands.' },
        { title: 'MIT: The Missing Semester of CS Education', type: 'Video/Course', url: 'https://missing.csail.mit.edu/', description: 'Shell tools, scripting, data wrangling, and version control.' },
        { title: 'Learn Git Branching', type: 'Interactive Course', url: 'https://learngitbranching.js.org/', description: 'Visual, interactive drills for branching, rebasing and cherry-picking.' }
      ]
    },
    {
      id: 'p1-web-net', phase: 1, title: 'How the Web Works: HTTP, DNS, TLS & Networking', category: 'Backend', duration: '1 Week',
      summary: 'Understand what really happens between a browser and a server — the foundation every senior engineer is expected to explain clearly.',
      learningObjectives: [
        'Explain the full request lifecycle: DNS lookup, TCP/TLS handshake, HTTP request, response, rendering',
        'Know HTTP/1.1 vs HTTP/2 vs HTTP/3, headers, caching semantics, cookies and CORS',
        'Understand proxies, load balancers, CDNs and how they change a request'
      ],
      subtopics: st('net', [
        'OSI/TCP-IP Layers, TCP vs UDP, Ports & Sockets',
        'DNS Resolution, Records (A, CNAME, MX, TXT) & TTL',
        'TLS Handshake, Certificates & HTTPS',
        'HTTP Methods, Status Codes, Headers & Caching (ETag, Cache-Control)',
        'HTTP/2 Multiplexing & HTTP/3 (QUIC)',
        'Cookies, Sessions, CORS & Same-Origin Policy'
      ]),
      interviewQuestions: [
        'What happens when you type a URL into the browser and press Enter?',
        'How does Cache-Control: no-cache differ from no-store?',
        'Why does a CORS preflight request happen, and how do you fix a CORS error properly?'
      ],
      milestoneProject: { title: 'Raw HTTP Inspector', description: 'Write a tiny HTTP server with only sockets (no framework) that logs headers, serves cached static files with ETags, and supports HTTPS with a self-signed cert.' },
      resources: [
        { title: 'MDN: An Overview of HTTP', type: 'Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', description: 'Clear reference for HTTP messages, caching, cookies and CORS.' },
        { title: 'High Performance Browser Networking', type: 'Book/Guide', url: 'https://hpbn.co/', description: 'Free full book by Ilya Grigorik on TCP, TLS, HTTP/2 and performance.' },
        { title: 'Cloudflare Learning Center', type: 'Book/Guide', url: 'https://www.cloudflare.com/learning/', description: 'Short explainers on DNS, CDNs, TLS, DDoS and networking.' }
      ]
    },
    {
      id: 'p1-html-css', phase: 1, title: 'Modern HTML5 & CSS3 Architecture', category: 'Frontend', duration: '2 Weeks',
      summary: 'Build robust, semantic, accessible, and responsive user interfaces using modern CSS engines (Flexbox, Grid, Container Queries).',
      learningObjectives: [
        'Write semantic HTML5 adhering to WCAG 2.1 AA accessibility guidelines',
        'Master CSS Grid, Flexbox, custom properties (CSS variables), and fluid typography',
        'Understand browser rendering pipelines: Reflow, Repaint, and CSS containment'
      ],
      subtopics: st('css', [
        'Semantic HTML5 Structure & ARIA Accessibility Roles',
        'CSS Grid, Flexbox & Responsive Layout Patterns',
        'CSS Variables, Themes & CSS Container Queries',
        'Browser Rendering Engine Optimization & Critical Path',
        'CSS Specificity, Cascade Layers & BEM/Utility-First Methodologies',
        'Forms, Validation States & Keyboard Navigation'
      ]),
      interviewQuestions: [
        'How would you center an element horizontally and vertically — give three ways.',
        'What triggers a reflow vs a repaint, and how do you avoid layout thrashing?',
        'How do you make a custom dropdown accessible to screen-reader users?'
      ],
      milestoneProject: { title: 'Enterprise Accessible UI Design System', description: 'Design a responsive, accessible multi-theme component library using pure HTML5 and modern CSS custom properties.' },
      resources: [
        { title: 'MDN Web Docs: Learn Web Development', type: 'Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn', description: 'The gold standard documentation for HTML, CSS, and browser APIs.' },
        { title: 'CSS-Tricks: Complete Guide to Flexbox', type: 'Book/Guide', url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/', description: 'Visual layout guides and cheat sheets.' },
        { title: 'Web.dev: Learn CSS by Google', type: 'Interactive Course', url: 'https://web.dev/learn/css/', description: 'Structured course covering modern CSS fundamentals and layouts.' }
      ]
    },
    {
      id: 'p1-javascript', phase: 1, title: 'JavaScript Deep Dive & Asynchronous Core', category: 'Frontend', duration: '4 Weeks',
      summary: 'Master JavaScript internals including the Event Loop, Closures, Prototypal Inheritance, Memory Management, and Async/Await.',
      learningObjectives: [
        'Understand JS execution context, call stack, microtask/macrotask queues, and event loop',
        'Master ES6+ features: Destructuring, Modules, Promises, Async Generators, Iterators',
        'Diagnose memory leaks, closures memory consumption, and DOM performance'
      ],
      subtopics: st('js', [
        'Execution Context, Hoisting, Scope & Closures',
        'Event Loop, Microtasks, Promises & Async/Await',
        'Prototypes, Classes & Object-Oriented Patterns in JS',
        'Fetch API, AbortController, ES Modules & Web APIs',
        'Functional Patterns: Immutability, Higher-Order Functions, Currying & Debounce/Throttle',
        'Memory Leaks, Garbage Collection & Chrome DevTools Profiling'
      ]),
      interviewQuestions: [
        'Predict the output order of a snippet mixing setTimeout, Promise.then and console.log.',
        'Implement debounce from scratch and explain when you would use throttle instead.',
        'What is `this` inside an arrow function vs a regular method?'
      ],
      milestoneProject: { title: 'Event-Driven Asynchronous State Engine', description: 'Build a vanilla JavaScript reactive event-emitter framework with custom promise pools, caching layer, and retry mechanisms.' },
      resources: [
        { title: 'JavaScript.info: Modern JS Tutorial', type: 'Book/Guide', url: 'https://javascript.info/', description: 'In-depth explanation from basics to advanced JS patterns.' },
        { title: "You Don't Know JS Yet (Book Series)", type: 'Book/Guide', url: 'https://github.com/getify/You-Dont-Know-JS', description: 'Deep mechanics of JavaScript scope, closures, and object prototypes.' },
        { title: 'FreeCodeCamp: JavaScript Algorithms & Data Structures', type: 'Interactive Course', url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', description: 'Interactive coding challenges and data structures.' }
      ]
    },
    {
      id: 'p1-dsa', phase: 1, title: 'Data Structures, Algorithms & Problem Solving', category: 'Career', duration: 'Continuous (3-5 problems/week)',
      summary: 'Build the problem-solving muscle that coding interviews test — practised steadily alongside every other phase, not crammed at the end.',
      learningObjectives: [
        'Analyse time and space complexity with Big-O for any solution you write',
        'Recognise the core patterns: two pointers, sliding window, hashing, BFS/DFS, binary search, DP',
        'Solve medium-level problems in 30–40 minutes while explaining your reasoning out loud'
      ],
      subtopics: st('dsa', [
        'Big-O Complexity Analysis (Time & Space)',
        'Arrays, Strings, Hash Maps & Sets',
        'Two Pointers, Sliding Window & Prefix Sums',
        'Stacks, Queues, Linked Lists & Heaps',
        'Trees, Graphs, BFS/DFS & Topological Sort',
        'Binary Search, Recursion, Backtracking & Dynamic Programming'
      ]),
      interviewQuestions: [
        'Find the longest substring without repeating characters.',
        'Detect a cycle in a directed graph (e.g. circular service dependencies).',
        'Merge K sorted lists — what is the complexity of your approach?'
      ],
      milestoneProject: { title: 'NeetCode 150 Tracker', description: 'Work through a curated list of ~150 problems by pattern; keep a public GitHub repo with your solutions and a short note on the pattern each one uses.' },
      resources: [
        { title: 'NeetCode Roadmap', type: 'Interactive Course', url: 'https://neetcode.io/roadmap', description: 'Problems grouped by pattern with free video explanations.' },
        { title: 'Tech Interview Handbook: Algorithms', type: 'Book/Guide', url: 'https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/', description: 'Cheat sheets and study plan for every data structure.' },
        { title: 'LeetCode (free tier)', type: 'Interactive Course', url: 'https://leetcode.com/problemset/', description: 'The standard practice platform; the free problem set is enough.' }
      ]
    },

    // ───────────── PHASE 2 ─────────────
    {
      id: 'p2-typescript', phase: 2, title: 'Enterprise TypeScript & Type Safety', category: 'Frontend', duration: '3 Weeks',
      summary: 'Enforce strict compile-time type safety across full-stack applications with advanced generics, utility types, and strict mode.',
      learningObjectives: [
        'Utilize advanced generic constraints, conditional types, mapped types, and template literals',
        'Structure domain models with type-safe APIs, discriminated unions, and zod validations',
        'Configure enterprise `tsconfig.json` for strict type checks and module resolution'
      ],
      subtopics: st('ts', [
        'Generics, Utility Types (Pick, Omit, Record, Partial)',
        'Discriminated Unions & Type Guard Narrowing',
        'Type-Safe API Contracts & Runtime Validation (Zod)',
        'Strict TS Config & Declaration Files (.d.ts)',
        'Conditional, Mapped & Template Literal Types',
        'Monorepo Type Sharing Between Front-End & Back-End'
      ]),
      interviewQuestions: [
        'interface vs type — when does the difference matter?',
        'Why is `unknown` safer than `any`?',
        'How do you keep API types in sync between a React client and a Node/Java server?'
      ],
      milestoneProject: { title: 'Type-Safe Event-Driven Store Library', description: 'Build a generic TypeScript state management store supporting typed actions, middleware, dynamic selectors, and immutability.' },
      resources: [
        { title: 'TypeScript Official Handbook', type: 'Docs', url: 'https://www.typescriptlang.org/docs/', description: 'Official guide covering syntax, type manipulation, and configuration.' },
        { title: 'Total TypeScript Free Tutorials (Matt Pocock)', type: 'Book/Guide', url: 'https://www.totaltypescript.com/tutorials', description: 'Free exercises on complex TS patterns and generics.' },
        { title: 'Type Challenges', type: 'Interactive Course', url: 'https://github.com/type-challenges/type-challenges', description: 'Graded type-level puzzles from easy to extreme.' }
      ]
    },
    {
      id: 'p2-framework', phase: 2, title: `Front-End Framework Architecture (${tracks.fe})`, category: 'Frontend', duration: '4 Weeks',
      summary: `Build complex component-driven web applications using ${tracks.fe} with optimized rendering and scalable state management.`,
      learningObjectives: [
        `Master component lifecycle, state management, and props in ${tracks.fe}`,
        'Implement global state patterns (Context, Zustand, Redux Toolkit, or Pinia/NgRx)',
        'Optimize performance via lazy loading, memoization, and bundle splitting'
      ],
      subtopics: st('fe', [
        `${tracks.fe} Core Components & Lifecycle Hooks`,
        'Global State Management (Zustand/Redux/Signals)',
        'Routing, Guards, Suspense & Dynamic Imports',
        'Performance Profiling, Memoization & Bundle Size Optimization',
        'Server State & Data Fetching (TanStack Query / RxJS)',
        'Forms at Scale (React Hook Form / Reactive Forms) & Error Boundaries'
      ]),
      interviewQuestions: [
        tracks.fe === 'React' ? 'Why does a component re-render, and how do useMemo/useCallback/React.memo help?' : `How does change detection / reactivity work in ${tracks.fe}?`,
        'Where should server data live vs UI state? Justify your choice.',
        'How would you cut a 3 MB JavaScript bundle in half?'
      ],
      milestoneProject: { title: `Enterprise Analytics Dashboard (${tracks.fe})`, description: 'Construct a multi-tab real-time monitoring dashboard with custom data tables, dynamic charts, theme switcher, and persistent user filters.' },
      resources: tracks.fe === 'React' ? [
        { title: 'React Official Documentation', type: 'Docs', url: 'https://react.dev/learn', description: 'The interactive React documentation with modern Hooks.' },
        { title: 'Full Stack Open (React parts)', type: 'Interactive Course', url: 'https://fullstackopen.com/en/', description: 'University of Helsinki deep dive into modern React web apps.' },
        { title: 'Zustand Docs', type: 'Docs', url: 'https://zustand.docs.pmnd.rs/', description: 'Minimal, scalable state management for React.' },
        { title: 'TanStack Query Docs', type: 'Docs', url: 'https://tanstack.com/query/latest/docs/framework/react/overview', description: 'Server-state caching, refetching and mutations.' }
      ] : tracks.fe === 'Angular' ? [
        { title: 'Angular Official Documentation', type: 'Docs', url: 'https://angular.dev/', description: 'Components, signals, directives, and RxJS integration.' },
        { title: 'Angular First App Tutorial', type: 'Interactive Course', url: 'https://angular.dev/tutorials/first-app', description: 'Step-by-step full feature Angular application.' },
        { title: 'Learn RxJS', type: 'Docs', url: 'https://www.learnrxjs.io/', description: 'Operators explained with examples.' }
      ] : [
        { title: 'Vue.js Official Documentation', type: 'Docs', url: 'https://vuejs.org/guide/introduction.html', description: 'Composition API, reactivity engine, and SFC guide.' },
        { title: 'Pinia Docs', type: 'Docs', url: 'https://pinia.vuejs.org/', description: 'Official Vue state management.' },
        { title: 'Vue School Free Courses', type: 'Video/Course', url: 'https://vueschool.io/', description: 'Free introductory courses for Vue 3.' }
      ]
    },
    {
      id: 'p2-nextjs', phase: 2, title: 'Full-Stack Framework & SSR (Next.js)', category: 'Frontend', duration: '3 Weeks',
      summary: 'Architect high-performance web platforms using Next.js App Router, React Server Components (RSC), and Server Actions.',
      learningObjectives: [
        'Master Next.js App Router layout hierarchy, routing, parallel routes, and middleware',
        'Understand SSR, SSG and Incremental Static Regeneration (ISR) and when to pick each',
        'Secure server actions, optimize images/fonts, and configure edge caching'
      ],
      subtopics: st('next', [
        'App Router Layouts, Pages & Dynamic Routing',
        'React Server Components (RSC) vs Client Components',
        'Server Actions, Form Validation & Revalidation API',
        'Middleware Authentication, Headers & Edge Runtime',
        'Caching Layers: Request Memoization, Data Cache & Full Route Cache',
        'Metadata API, Sitemaps & SEO for Server-Rendered Pages'
      ]),
      interviewQuestions: [
        'When would you choose SSR over SSG or ISR for a telecom offers page?',
        'What code is safe to put in a Server Component, and what is not?',
        'How do you invalidate cached data after a user updates their plan?'
      ],
      milestoneProject: { title: 'Full-Stack Next.js Telecom Customer Portal', description: 'Build a server-rendered dashboard with protected routes, server action form submissions, streaming dynamic tables, and SEO optimization.' },
      resources: [
        { title: 'Next.js Official Learn Course', type: 'Interactive Course', url: 'https://nextjs.org/learn', description: 'Build a full App Router application step by step.' },
        { title: 'Next.js Documentation', type: 'Docs', url: 'https://nextjs.org/docs', description: 'Rendering modes, routing, caching and configuration.' }
      ]
    },
    {
      id: 'p2-perf-seo', phase: 2, title: 'Web Performance, SEO & Accessibility', category: 'Frontend', duration: '2 Weeks',
      summary: 'VOIS web-application roles explicitly own portal KPIs and SEO. Learn to measure, fix and protect Core Web Vitals, search ranking and accessibility.',
      learningObjectives: [
        'Measure and improve Core Web Vitals (LCP, INP, CLS) with Lighthouse and real-user data',
        'Apply technical SEO: crawlability, structured data, canonical URLs, sitemaps, hreflang (Arabic/English)',
        'Audit and fix accessibility issues against WCAG 2.2 AA'
      ],
      subtopics: st('perf', [
        'Core Web Vitals: LCP, INP, CLS & How to Fix Each',
        'Lighthouse, PageSpeed Insights & Real User Monitoring',
        'Image/Font Optimization, Lazy Loading & Code Splitting',
        'Technical SEO: Meta Tags, Canonicals, Sitemaps & robots.txt',
        'Structured Data (JSON-LD) & Multilingual SEO (hreflang, RTL)',
        'WCAG 2.2 Audits: Contrast, Focus, Screen Readers & axe DevTools'
      ]),
      interviewQuestions: [
        'Our landing page LCP is 4.5 s on mobile. Walk me through how you would fix it.',
        'How do you serve an Arabic and English version of a page without hurting SEO?',
        'What is INP and why did it replace FID?'
      ],
      milestoneProject: { title: 'Portal Performance & SEO Audit', description: 'Take a real public site (or your Next.js portal), record a Lighthouse baseline, fix the top issues, and publish a before/after report with Web Vitals, SEO and accessibility scores.' },
      resources: [
        { title: 'web.dev: Learn Performance', type: 'Interactive Course', url: 'https://web.dev/learn/performance', description: 'Google course on loading, rendering and Web Vitals.' },
        { title: 'Google Search Central: SEO Starter Guide', type: 'Docs', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', description: 'Official guide to how Google crawls and ranks pages.' },
        { title: 'web.dev: Learn Accessibility', type: 'Interactive Course', url: 'https://web.dev/learn/accessibility', description: 'Practical accessibility course with WCAG mapping.' }
      ]
    },
    {
      id: 'p2-ui-eng', phase: 2, title: 'UI Engineering: Tailwind, Component Libraries & Storybook', category: 'Frontend', duration: '1 Week',
      summary: 'Ship consistent UIs fast with utility CSS, accessible component primitives and isolated component development.',
      learningObjectives: [
        'Build design-system components with Tailwind CSS and design tokens',
        'Use accessible primitives (Radix / shadcn/ui / Angular CDK) instead of hand-rolling them',
        'Document and visually test components in Storybook'
      ],
      subtopics: st('ui', [
        'Tailwind CSS Utilities, Config & Design Tokens',
        'Accessible Primitives (Radix, shadcn/ui, Angular CDK)',
        'Storybook Stories, Controls & Docs',
        'Visual Regression & Interaction Tests',
        'Dark Mode, Theming & RTL Layout Support'
      ]),
      interviewQuestions: [
        'How do you keep a shared component library consistent across five product teams?',
        'Utility-first CSS vs CSS Modules — trade-offs at scale?',
        'How would you add RTL (Arabic) support to an existing component library?'
      ],
      milestoneProject: { title: 'Telecom Component Library', description: 'Publish a Storybook of 10 components (plan card, usage meter, bill table, modal, toast…) with light/dark and LTR/RTL variants.' },
      resources: [
        { title: 'Tailwind CSS Docs', type: 'Docs', url: 'https://tailwindcss.com/docs', description: 'Official reference and core concepts.' },
        { title: 'Storybook Tutorials', type: 'Interactive Course', url: 'https://storybook.js.org/tutorials/', description: 'Intro to Storybook and design systems.' },
        { title: 'shadcn/ui', type: 'Docs', url: 'https://ui.shadcn.com/', description: 'Copy-paste accessible components built on Radix.' }
      ]
    },
    {
      id: 'p2-mobile', phase: 2, title: 'Cross-Platform Mobile (React Native & Expo)', category: 'Frontend', duration: '3 Weeks',
      summary: 'Extend your full-stack skills to Android and iOS — a strong differentiator for telecom self-care apps.',
      learningObjectives: [
        'Build screens, navigation and native-feeling lists with React Native',
        'Handle offline storage, push notifications and secure token storage',
        'Build and ship APK/AAB and iOS builds with Expo EAS'
      ],
      subtopics: st('rn', [
        'Core Components, Flexbox Layout & Platform Differences',
        'Navigation (Expo Router / React Navigation)',
        'Networking, Offline Storage & Secure Store for Tokens',
        'Push Notifications & Deep Linking',
        'Performance: FlatList, Re-renders & Hermes',
        'Builds & Releases with Expo EAS (APK/AAB)'
      ]),
      interviewQuestions: [
        'How does React Native render native views, and what changed with the New Architecture?',
        'How do you store a refresh token securely on a phone?',
        'A list of 5,000 items scrolls badly. What do you check?'
      ],
      milestoneProject: { title: 'My Line Self-Care App', description: 'A mobile app showing balance, data usage meter, bundle purchase flow and push notifications, consuming your own back-end API.' },
      resources: [
        { title: 'React Native Docs', type: 'Docs', url: 'https://reactnative.dev/docs/getting-started', description: 'Official guide to components and APIs.' },
        { title: 'Expo Documentation & Tutorial', type: 'Interactive Course', url: 'https://docs.expo.dev/tutorial/introduction/', description: 'Build and ship a full app with Expo.' }
      ]
    },

    // ───────────── PHASE 3 ─────────────
    {
      id: 'p3-backend-arch', phase: 3,
      title: isJava ? 'Core Java, JVM & Concurrency' : `Enterprise Back-End Runtime (${tracks.be})`,
      category: 'Backend', duration: '5 Weeks',
      summary: isJava
        ? 'Master modern Java (17/21) — collections, streams, records, concurrency and JVM tuning — the base every VOIS Java+React role expects.'
        : `Build resilient server applications, microservices, and background workers using ${tracks.be}.`,
      learningObjectives: [
        `Master asynchronous processing, concurrency, and architecture patterns in ${tracks.be}`,
        'Implement layered clean architecture (Controllers, Services, Repositories, Domain Models)',
        'Handle error handling pipelines, structured JSON logging, and middleware stacks'
      ],
      subtopics: st('be', [
        `${tracks.be} Core Architecture & Middleware Pipeline`,
        'Clean Architecture / Layered Design Patterns',
        'Asynchronous Task Processing & Queue Workers',
        'Structured Logging & Health Checks',
        isJava ? 'Collections, Streams, Records & Modern Java 21 Features' : tracks.be.includes('Go') ? 'Goroutines, Channels, Context & the Go Memory Model' : 'Concurrency Model: Event Loop / Threads / Worker Pools',
        isJava ? 'JVM Memory, Garbage Collectors & Virtual Threads' : 'Configuration, Environment Profiles & Graceful Shutdown'
      ]),
      interviewQuestions: isJava ? [
        'HashMap internals: what happens on a hash collision, and how did Java 8 change it?',
        'What are virtual threads and when do they help a Spring Boot service?',
        'How would you diagnose an OutOfMemoryError in production?'
      ] : [
        `How does ${tracks.be} handle 10,000 concurrent requests?`,
        'Where does business logic belong in a layered architecture, and why?',
        'How do you shut down a service without dropping in-flight requests?'
      ],
      milestoneProject: { title: `Telecom Subscription Service API (${tracks.be})`, description: 'Build a production-grade REST API with dependency injection, middleware security, request validation, and integration tests.' },
      resources: tracks.be.includes('Node') ? [
        { title: 'Full Stack Open: Node.js & Express', type: 'Interactive Course', url: 'https://fullstackopen.com/en/part3', description: 'Production Node.js web server architecture.' },
        { title: 'NestJS Documentation', type: 'Docs', url: 'https://docs.nestjs.com/', description: 'Enterprise Node.js framework with DI and modules.' },
        { title: 'Node.js Best Practices', type: 'Book/Guide', url: 'https://github.com/goldbergyoni/nodebestpractices', description: 'The most complete community guide to production Node.' }
      ] : tracks.be.includes('.NET') ? [
        { title: 'Microsoft Learn: ASP.NET Core', type: 'Interactive Course', url: 'https://learn.microsoft.com/en-us/aspnet/core/', description: 'Build web apps and REST APIs with C# and .NET.' },
        { title: '.NET Architecture Guides', type: 'Book/Guide', url: 'https://learn.microsoft.com/en-us/dotnet/architecture/', description: 'Free e-books on microservices and web app design.' }
      ] : isJava ? [
        { title: 'Dev.java: Learn Java', type: 'Docs', url: 'https://dev.java/learn/', description: 'Official Oracle tutorials for modern Java.' },
        { title: 'University of Helsinki Java MOOC', type: 'Interactive Course', url: 'https://java-programming.mooc.fi/', description: 'Premier free Java programming and OOP course.' },
        { title: 'Baeldung Java Guides', type: 'Book/Guide', url: 'https://www.baeldung.com/', description: 'Thousands of focused Java and Spring tutorials.' }
      ] : tracks.be.includes('Go') ? [
        { title: 'A Tour of Go', type: 'Interactive Course', url: 'https://go.dev/tour/', description: 'Official interactive introduction.' },
        { title: 'Go by Example', type: 'Book/Guide', url: 'https://gobyexample.com/', description: 'Annotated example programs for every concept.' },
        { title: 'Effective Go', type: 'Docs', url: 'https://go.dev/doc/effective_go', description: 'Idiomatic Go from the Go team.' }
      ] : [
        { title: 'FastAPI Documentation', type: 'Docs', url: 'https://fastapi.tiangolo.com/', description: 'High-performance Python web framework.' },
        { title: 'Real Python Tutorials', type: 'Book/Guide', url: 'https://realpython.com/', description: 'In-depth Python server development guides.' }
      ]
    },
    {
      id: 'p3-spring', phase: 3, title: 'Java & Spring Boot for Enterprise (most requested at VOIS)', category: 'Backend', duration: isJava ? '5 Weeks' : '4 Weeks',
      summary: 'Most VOIS Egypt senior full-stack postings ask for Java + Spring Boot with React. Even on another track, knowing Spring Boot widens the roles you can apply for.',
      learningObjectives: [
        'Build REST services with Spring Boot, Spring Web and Spring Data JPA',
        'Secure services with Spring Security (JWT / OAuth2 resource server)',
        'Test with JUnit 5, Mockito and Testcontainers; build with Maven/Gradle'
      ],
      subtopics: st('spring', [
        'Spring Core: IoC Container, Beans & Dependency Injection',
        'Spring Boot Auto-Configuration, Profiles & Actuator',
        'Spring Web: REST Controllers, Validation & Exception Handling',
        'Spring Data JPA, Hibernate, N+1 Queries & Transactions',
        'Spring Security: JWT, OAuth2 Resource Server & Method Security',
        'Testing: JUnit 5, Mockito, @SpringBootTest & Testcontainers',
        'Maven/Gradle Builds, Multi-Module Projects & Dependency Management'
      ]),
      interviewQuestions: [
        'What does @Transactional actually do, and why does it not work on a private method?',
        'How do you detect and fix an N+1 query problem in JPA?',
        'Explain the Spring bean lifecycle and the difference between singleton and prototype scope.'
      ],
      milestoneProject: { title: 'Spring Boot Billing Microservice', description: 'A Spring Boot 3 service for invoices and payments with JPA, Flyway migrations, Spring Security JWT, Actuator health checks, and Testcontainers integration tests.' },
      resources: [
        { title: 'Spring Guides', type: 'Docs', url: 'https://spring.io/guides', description: 'Official short guides for every Spring feature.' },
        { title: 'Spring Academy', type: 'Interactive Course', url: 'https://spring.academy/courses', description: 'Official free Spring Boot courses with labs.' },
        { title: 'Baeldung: Spring Boot', type: 'Book/Guide', url: 'https://www.baeldung.com/spring-boot', description: 'Practical Spring Boot tutorials.' }
      ]
    },
    {
      id: 'p3-sqldb', phase: 3, title: `Relational Database Engineering (${tracks.db})`, category: 'Database', duration: '4 Weeks',
      summary: `Design normalized relational schemas, write high-performance SQL queries, master transactions, and optimize indexes on ${tracks.db}.`,
      learningObjectives: [
        'Design normalized 3NF schemas, foreign key relationships, and migration scripts',
        'Master SQL indexing strategies (B-Tree, Hash, GIN), EXPLAIN execution plans, and query tuning',
        'Manage ACID transactions, isolation levels, row locks, and deadlock prevention'
      ],
      subtopics: st('sql', [
        'Schema Design, Normalization & Migration Management',
        'Advanced Joins, Subqueries & CTE Window Functions',
        'Indexing Strategies, Query Execution Plans & Tuning',
        'ACID Transactions, Locking & ORM Integrations (JPA/Prisma/EF Core)',
        'Isolation Levels, MVCC & Deadlock Analysis',
        'Partitioning, Read Replicas, Backups & Connection Pooling'
      ]),
      interviewQuestions: [
        'A query on a 50M-row table takes 8 s. How do you investigate it?',
        'Explain READ COMMITTED vs REPEATABLE READ with an example anomaly.',
        'When would you denormalize on purpose?'
      ],
      milestoneProject: { title: 'High-Volume Billing Database System', description: 'Architect a schema for subscriber billing, implement migrations, write complex reporting queries, and optimize index performance on 10M+ generated rows.' },
      resources: [
        { title: 'PostgreSQL Tutorial', type: 'Book/Guide', url: 'https://www.postgresqltutorial.com/', description: 'Comprehensive guide to SQL and administration.' },
        { title: 'SQLBolt: Interactive SQL Lessons', type: 'Interactive Course', url: 'https://sqlbolt.com/', description: 'Hands-on browser SQL lessons.' },
        { title: 'Use The Index, Luke!', type: 'Book/Guide', url: 'https://use-the-index-luke.com/', description: 'The definitive guide to database indexing for developers.' },
        { title: 'CMU Intro to Database Systems (YouTube)', type: 'Video/Course', url: 'https://15445.courses.cs.cmu.edu/', description: 'University course on how databases work inside.' }
      ]
    },
    {
      id: 'p3-nosqldb', phase: 3, title: 'NoSQL & Document Databases (MongoDB)', category: 'Database', duration: '2 Weeks',
      summary: 'Model unstructured and high-velocity data using MongoDB, aggregation pipelines, and document relationships.',
      learningObjectives: [
        'Master MongoDB document data modeling vs relational schema design',
        'Build multi-stage Aggregation Framework pipelines for analytics',
        'Implement indexing, sharding, replica sets, and change streams'
      ],
      subtopics: st('nosql', [
        'Document Data Modeling & Embedding vs Referencing',
        'MongoDB Aggregation Pipeline Framework',
        'Single & Compound Indexing, TTL & Text Search',
        'Replica Sets, High Availability & MongoDB Atlas',
        'Choosing a Store: Document vs Key-Value vs Wide-Column vs Search (Elasticsearch)'
      ]),
      interviewQuestions: [
        'When would you pick MongoDB over PostgreSQL for a new feature — and when not?',
        'Embed or reference: model customers, lines and call records.',
        'How does a MongoDB replica set elect a new primary?'
      ],
      milestoneProject: { title: 'Real-time Event Logging & Analytics Engine', description: 'Build a high-throughput NoSQL event store with automated TTL expiration and analytical aggregation pipelines.' },
      resources: [
        { title: 'MongoDB University Free Courses', type: 'Interactive Course', url: 'https://learn.mongodb.com/', description: 'Official courses on modeling and aggregation.' },
        { title: 'MongoDB Official Documentation', type: 'Docs', url: 'https://www.mongodb.com/docs/', description: 'Complete manual for CRUD and administration.' }
      ]
    },
    {
      id: 'p3-redis', phase: 3, title: 'Caching & In-Memory Data with Redis', category: 'Database', duration: '1 Week',
      summary: 'Use Redis for caching, sessions, rate limiting, queues and leaderboards — and know the invalidation traps.',
      learningObjectives: [
        'Apply cache-aside, write-through and write-behind patterns correctly',
        'Use Redis data structures (strings, hashes, sorted sets, streams) for real features',
        'Prevent cache stampede, stale data and hot keys'
      ],
      subtopics: st('redis', [
        'Redis Data Structures & Core Commands',
        'Caching Patterns: Cache-Aside, Write-Through, TTL Strategy',
        'Cache Invalidation, Stampede Protection & Hot Keys',
        'Sessions, Rate Limiting & Distributed Locks',
        'Redis Streams / Pub-Sub & Persistence (RDB/AOF)'
      ]),
      interviewQuestions: [
        'How do you keep a cache consistent with the database after an update?',
        'Design a rate limiter of 100 requests/minute per user using Redis.',
        'What is a cache stampede and how do you prevent it?'
      ],
      milestoneProject: { title: 'Cached Offers Catalogue', description: 'Put Redis in front of your offers API, measure latency before/after, and add per-user rate limiting with sliding windows.' },
      resources: [
        { title: 'Redis University (free)', type: 'Interactive Course', url: 'https://redis.io/learn/university', description: 'Official free courses with certificates.' },
        { title: 'Redis Documentation', type: 'Docs', url: 'https://redis.io/docs/latest/', description: 'Data types, commands and patterns.' }
      ]
    },
    {
      id: 'p3-security', phase: 3, title: 'Web Security, Auth & Vulnerability Mitigation', category: 'Backend', duration: '2 Weeks',
      summary: 'Secure enterprise applications using OAuth 2.0, OpenID Connect, JWT, RBAC, and protect against OWASP Top 10 vulnerabilities.',
      learningObjectives: [
        'Implement secure authentication flows: JWT access/refresh tokens, OAuth 2.0 Authorization Code + PKCE',
        'Enforce Role-Based (RBAC) and Attribute-Based Access Control (ABAC)',
        'Mitigate OWASP Top 10 vulnerabilities: SQLi, XSS, CSRF, CORS misconfigurations, SSRF'
      ],
      subtopics: st('sec', [
        'OAuth 2.0, OpenID Connect & JWT Token Lifecycle',
        'Role-Based Access Control (RBAC) Middleware',
        'OWASP Top 10 Mitigation (SQLi, XSS, CSRF, CORS)',
        'Password Hashing (Argon2/Bcrypt) & Rate Limiting',
        'Secrets Management (Vault / Cloud Secret Managers) & Key Rotation',
        'Dependency Scanning, SAST/DAST & Secure Code Review'
      ]),
      interviewQuestions: [
        'Where should a SPA store its access token, and why?',
        'Walk through the OAuth 2.0 Authorization Code flow with PKCE.',
        'How does a CSRF attack work and how do SameSite cookies help?'
      ],
      milestoneProject: { title: 'Zero-Trust Identity Provider Microservice', description: 'Build an auth microservice supporting OAuth2 login, JWT generation with rotation, rate limiting, and RBAC guards.' },
      resources: [
        { title: 'PortSwigger Web Security Academy', type: 'Interactive Course', url: 'https://portswigger.net/web-security', description: 'Premier free hands-on web security labs.' },
        { title: 'OWASP Top 10', type: 'Docs', url: 'https://owasp.org/www-project-top-ten/', description: 'Standard security awareness document.' },
        { title: 'OWASP Cheat Sheet Series', type: 'Book/Guide', url: 'https://cheatsheetseries.owasp.org/', description: 'Concise how-tos for auth, sessions, JWT and more.' }
      ]
    },

    // ───────────── PHASE 4 ─────────────
    {
      id: 'p4-api-design', phase: 4, title: 'API Engineering: RESTful & GraphQL Architecture', category: 'Backend', duration: '3 Weeks',
      summary: 'Design robust API contracts using RESTful standards, OpenAPI specifications, and modern GraphQL schemas.',
      learningObjectives: [
        'Design RESTful APIs following HTTP semantics, idempotency, versioning, and pagination',
        'Create OpenAPI 3 / Swagger documentation and generate SDKs',
        'Build GraphQL servers and solve the N+1 problem with DataLoader'
      ],
      subtopics: st('api', [
        'REST Architecture, HTTP Status Codes & Versioning',
        'OpenAPI 3.0 / Swagger Specs & Automated Docs',
        'GraphQL Schemas, Queries, Mutations & Resolvers',
        'GraphQL Batching & DataLoader N+1 Problem Fix',
        'Pagination, Filtering, Idempotency Keys & Error Formats (RFC 9457)',
        'gRPC & Protocol Buffers for Service-to-Service Calls'
      ]),
      interviewQuestions: [
        'How do you make a "top-up balance" POST endpoint safe to retry?',
        'Cursor vs offset pagination — which and why?',
        'How do you version an API without breaking mobile apps already in the store?'
      ],
      milestoneProject: { title: 'Dual-Protocol Gateway (REST & GraphQL)', description: 'Implement a unified API offering REST endpoints (with OpenAPI docs) and a GraphQL server with DataLoader batching.' },
      resources: [
        { title: 'Microsoft REST API Guidelines', type: 'Book/Guide', url: 'https://github.com/microsoft/api-guidelines', description: 'Battle-tested enterprise API design rules.' },
        { title: 'GraphQL Official Learning Guide', type: 'Docs', url: 'https://graphql.org/learn/', description: 'Schemas, types, and queries.' },
        { title: 'Apollo GraphQL Tutorials', type: 'Interactive Course', url: 'https://www.apollographql.com/tutorials/', description: 'Hands-on GraphQL client and server courses.' },
        { title: 'gRPC Documentation', type: 'Docs', url: 'https://grpc.io/docs/', description: 'Concepts and quick starts in many languages.' }
      ]
    },
    {
      id: 'p4-messaging', phase: 4, title: 'Messaging & Event-Driven Architecture (Kafka / RabbitMQ)', category: 'Backend', duration: '3 Weeks',
      summary: 'Decouple services and handle telecom-scale event streams (usage records, notifications, orders) reliably.',
      learningObjectives: [
        'Choose between queues (RabbitMQ) and logs (Kafka) for a given problem',
        'Guarantee delivery: at-least-once, idempotent consumers, dead-letter queues',
        'Apply the outbox pattern, event sourcing and CQRS where they pay off'
      ],
      subtopics: st('msg', [
        'Queues vs Pub/Sub vs Event Logs',
        'RabbitMQ Exchanges, Routing & Acknowledgements',
        'Kafka Topics, Partitions, Consumer Groups & Offsets',
        'Delivery Guarantees, Idempotent Consumers & Dead-Letter Queues',
        'Transactional Outbox, Event Sourcing & CQRS',
        'Schema Evolution (Avro/JSON Schema) & Event Contracts'
      ]),
      interviewQuestions: [
        'How do you guarantee an order event is published exactly when the DB row is committed?',
        'How does Kafka preserve ordering, and what breaks it?',
        'A consumer keeps failing on one poison message. What do you do?'
      ],
      milestoneProject: { title: 'Order-to-Activation Event Pipeline', description: 'Order service publishes events via an outbox to Kafka; provisioning and notification services consume them idempotently with a DLQ and retry policy.' },
      resources: [
        { title: 'Confluent Developer: Kafka Courses', type: 'Interactive Course', url: 'https://developer.confluent.io/courses/', description: 'Free Kafka fundamentals to advanced courses.' },
        { title: 'RabbitMQ Tutorials', type: 'Docs', url: 'https://www.rabbitmq.com/tutorials', description: 'Official tutorials in Java, Node, Go, Python and more.' },
        { title: 'microservices.io: Transactional Outbox', type: 'Book/Guide', url: 'https://microservices.io/patterns/data/transactional-outbox.html', description: 'Pattern explained by Chris Richardson.' }
      ]
    },
    {
      id: 'p4-realtime', phase: 4, title: 'Real-Time Web: WebSockets, SSE & Push', category: 'Backend', duration: '1 Week',
      summary: 'Deliver live usage counters, chat support and notifications without polling.',
      learningObjectives: [
        'Choose between WebSockets, Server-Sent Events and long polling',
        'Scale real-time connections horizontally with a pub/sub backplane',
        'Handle reconnection, authentication and back-pressure'
      ],
      subtopics: st('rt', [
        'WebSocket Protocol, Handshake & Heartbeats',
        'Server-Sent Events & When They Beat WebSockets',
        'Scaling Connections with Redis Pub/Sub or a Message Broker',
        'Auth, Reconnection & Message Ordering',
        'Web Push & Mobile Push Notifications (FCM)'
      ]),
      interviewQuestions: [
        'How would you push live data-usage updates to 1M connected users?',
        'WebSockets vs SSE for a notification feed?',
        'How do you authenticate a WebSocket connection?'
      ],
      milestoneProject: { title: 'Live Usage Meter', description: 'Stream simulated data-usage events to a React dashboard over SSE and a support chat over WebSockets, scaled across two server instances via Redis.' },
      resources: [
        { title: 'MDN: WebSockets API', type: 'Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API', description: 'Protocol and browser API reference.' },
        { title: 'MDN: Server-Sent Events', type: 'Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events', description: 'EventSource usage and server format.' },
        { title: 'Socket.IO Docs', type: 'Docs', url: 'https://socket.io/docs/v4/', description: 'Popular real-time library with rooms and adapters.' }
      ]
    },
    {
      id: 'p4-microservices', phase: 4, title: 'Microservices Patterns & Resilience', category: 'Architecture/Senior', duration: '3 Weeks',
      summary: 'Design, split and operate microservices — like the "Digital Agility Layer" services Vodafone describes — without building a distributed monolith.',
      learningObjectives: [
        'Decompose a domain into services with clear boundaries (DDD bounded contexts)',
        'Apply API Gateway, BFF, service discovery and config server patterns',
        'Build resilience: timeouts, retries, circuit breakers, bulkheads, sagas'
      ],
      subtopics: st('ms', [
        'Monolith vs Modular Monolith vs Microservices',
        'Domain-Driven Design: Bounded Contexts & Aggregates',
        'API Gateway, Backend-for-Frontend & Service Discovery',
        'Resilience: Timeouts, Retries, Circuit Breakers (Resilience4j)',
        'Distributed Transactions with the Saga Pattern',
        'Strangler Fig Migration from Legacy Systems'
      ]),
      interviewQuestions: [
        'How do you decide where one service ends and another begins?',
        'Orchestration vs choreography sagas — trade-offs?',
        'Service B is slow and taking Service A down with it. What patterns help?'
      ],
      milestoneProject: { title: 'Customer Journey Microservices', description: 'Split a monolithic "change plan" flow into customer, catalogue, order and billing services behind a gateway, with a saga and circuit breakers.' },
      resources: [
        { title: 'microservices.io Pattern Catalogue', type: 'Book/Guide', url: 'https://microservices.io/patterns/', description: 'The canonical list of microservice patterns.' },
        { title: 'Azure Cloud Design Patterns', type: 'Docs', url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/', description: 'Vendor-neutral explanations of resilience patterns.' },
        { title: 'Martin Fowler: Microservices Guide', type: 'Book/Guide', url: 'https://martinfowler.com/microservices/', description: 'Essays on when and how to use microservices.' }
      ]
    },
    {
      id: 'p4-docker', phase: 4, title: 'Docker Containerization', category: 'DevOps/Cloud', duration: '2 Weeks',
      summary: 'Containerize multi-container web applications using Docker, multi-stage builds, Docker Compose, and networking.',
      learningObjectives: [
        'Write optimized multi-stage Dockerfiles for small, non-root production images',
        'Orchestrate local multi-container environments using Docker Compose',
        'Manage container networking, volumes, and layer caching'
      ],
      subtopics: st('doc', [
        'Docker Engine Architecture, Images & Containers',
        'Multi-Stage Builds & Image Size Optimization',
        'Docker Compose Multi-Container Orchestration',
        'Container Bridge Networking & Storage Volumes',
        'Image Security Scanning (Trivy) & Distroless Base Images'
      ]),
      interviewQuestions: [
        'Why is my Docker build re-installing dependencies on every code change?',
        'Container vs virtual machine — what is actually isolated?',
        'How do you pass secrets to a container safely?'
      ],
      milestoneProject: { title: 'Containerized Full-Stack Environment', description: 'Docker Compose running front-end, back-end API, PostgreSQL, Redis and Kafka with health checks and one-command startup.' },
      resources: [
        { title: 'Docker Curriculum', type: 'Interactive Course', url: 'https://docker-curriculum.com/', description: 'Hands-on guide to getting started with Docker.' },
        { title: 'Docker Documentation', type: 'Docs', url: 'https://docs.docker.com/', description: 'Dockerfile syntax and CLI reference.' }
      ]
    },
    {
      id: 'p4-k8s', phase: 4, title: 'Kubernetes Orchestration & Cluster Management', category: 'DevOps/Cloud', duration: '3 Weeks',
      summary: 'Deploy, scale, and manage containerized microservices in production using Kubernetes.',
      learningObjectives: [
        'Understand the Kubernetes control plane and node architecture',
        'Deploy Pods, Deployments, Services, ConfigMaps, and Secrets',
        'Configure Ingress, autoscaling (HPA), probes and Helm charts'
      ],
      subtopics: st('k8s', [
        'Kubernetes Control Plane Architecture',
        'Pods, Deployments, ReplicaSets & Rollouts',
        'Services (ClusterIP, NodePort, LoadBalancer) & Ingress',
        'ConfigMaps, Secrets & Helm Package Management',
        'Liveness/Readiness Probes, Resource Requests & HPA',
        'OpenShift Basics & GitOps with Argo CD'
      ]),
      interviewQuestions: [
        'A pod is in CrashLoopBackOff. How do you debug it?',
        'Readiness vs liveness probe — what goes wrong if you mix them up?',
        'How does a rolling update avoid downtime?'
      ],
      milestoneProject: { title: 'Production Kubernetes Deployment', description: 'Package your services into Helm charts, deploy to Minikube/K3s with ingress, secrets, probes and HPA, synced by Argo CD.' },
      resources: [
        { title: 'Kubernetes Official Tutorials', type: 'Interactive Course', url: 'https://kubernetes.io/docs/tutorials/', description: 'Official hands-on tutorials.' },
        { title: 'Kubernetes Documentation', type: 'Docs', url: 'https://kubernetes.io/docs/home/', description: 'Concepts and reference.' },
        { title: 'Argo CD Getting Started', type: 'Docs', url: 'https://argo-cd.readthedocs.io/en/stable/getting_started/', description: 'GitOps continuous delivery for Kubernetes.' }
      ]
    },

    // ───────────── PHASE 5 ─────────────
    {
      id: 'p5-cloud-platform', phase: 5, title: `Cloud Infrastructure Architecture (${tracks.cloud})`, category: 'DevOps/Cloud', duration: '3 Weeks',
      summary: `Architect, deploy, and scale enterprise applications on ${tracks.cloud} using core cloud services.`,
      learningObjectives: [
        `Understand compute options, serverless execution, and container services on ${tracks.cloud}`,
        'Manage cloud databases, object storage, CDN distributions, and DNS routing',
        'Implement strict IAM, VPC security groups, and networking'
      ],
      subtopics: st('cloud', [
        `${tracks.cloud} Compute Services (VMs, Containers, Serverless)`,
        'Managed DBs & Object Storage',
        'Networking, VPCs, Subnets, Security Groups & DNS',
        'Identity & Access Management (IAM) Policies',
        'Serverless Functions & Event Triggers',
        'Cost Management, Tagging & the Well-Architected Framework'
      ]),
      interviewQuestions: [
        'How would you host a containerised API with a managed database privately?',
        'What does least-privilege IAM look like for a CI pipeline?',
        'Serverless vs containers for a bursty notification workload?'
      ],
      milestoneProject: { title: `Cloud-Native Deployment on ${tracks.cloud}`, description: 'Provision infrastructure to deploy a containerized app with TLS, managed database, storage bucket and a CDN — all inside the free tier.' },
      resources: tracks.cloud === 'AWS' ? [
        { title: 'AWS Skill Builder (free courses)', type: 'Interactive Course', url: 'https://skillbuilder.aws/', description: 'Official AWS learning with free foundational paths.' },
        { title: 'AWS Well-Architected Framework', type: 'Docs', url: 'https://aws.amazon.com/architecture/well-architected/', description: 'Pillars of reliable, secure, cost-effective design.' }
      ] : tracks.cloud === 'Azure' ? [
        { title: 'Microsoft Learn: Azure Training', type: 'Interactive Course', url: 'https://learn.microsoft.com/en-us/training/azure/', description: 'Official interactive modules for Azure.' },
        { title: 'Azure Architecture Center', type: 'Docs', url: 'https://learn.microsoft.com/en-us/azure/architecture/', description: 'Reference architectures and best practices.' }
      ] : [
        { title: 'Google Cloud Skills Boost', type: 'Interactive Course', url: 'https://www.cloudskillsboost.google/', description: 'Google Cloud labs and self-paced learning.' },
        { title: 'Google Cloud Architecture Center', type: 'Docs', url: 'https://cloud.google.com/architecture', description: 'Reference architectures and design guides.' }
      ]
    },
    {
      id: 'p5-cicd', phase: 5, title: 'CI/CD Pipelines, Jenkins, SonarQube & IaC', category: 'DevOps/Cloud', duration: '2 Weeks',
      summary: 'Automate build, test, quality gates and deployment. VOIS postings list Git, Jenkins, JIRA and SonarQube — learn GitHub Actions and Jenkins both.',
      learningObjectives: [
        'Write pipelines in GitHub Actions and Jenkins (declarative Jenkinsfile)',
        'Enforce quality gates with SonarQube: coverage, code smells, security hotspots',
        'Use zero-downtime deployment strategies and Terraform for repeatable infrastructure'
      ],
      subtopics: st('ci', [
        'GitHub Actions Workflows, Secrets & Runners',
        'Automated Container Registry Build & Push Pipelines',
        'Zero-Downtime Deployment Strategies (Blue/Green, Canary)',
        'Infrastructure as Code (IaC) Fundamentals with Terraform',
        'Jenkins Declarative Pipelines & Shared Libraries',
        'SonarQube Quality Gates, Coverage & Static Analysis'
      ]),
      interviewQuestions: [
        'Design a pipeline from pull request to production for a microservice.',
        'Blue/green vs canary — how do you roll back each?',
        'A SonarQube gate fails on coverage for legacy code. How do you handle it?'
      ],
      milestoneProject: { title: 'Automated Production CI/CD Pipeline', description: 'Multi-stage pipeline that lints, tests, runs a SonarQube gate, builds Docker images, applies Terraform and deploys a canary.' },
      resources: [
        { title: 'GitHub Actions Documentation', type: 'Docs', url: 'https://docs.github.com/en/actions', description: 'Workflow syntax and runners.' },
        { title: 'Jenkins Pipeline Tutorials', type: 'Docs', url: 'https://www.jenkins.io/doc/book/pipeline/', description: 'Official Jenkinsfile and pipeline guide.' },
        { title: 'SonarQube Documentation', type: 'Docs', url: 'https://docs.sonarsource.com/', description: 'Quality gates, rules and CI integration.' },
        { title: 'HashiCorp Terraform Tutorials', type: 'Interactive Course', url: 'https://developer.hashicorp.com/terraform/tutorials', description: 'Free Infrastructure as Code guides.' }
      ]
    },
    {
      id: 'p5-observability', phase: 5, title: 'Observability: Logs, Metrics, Traces & SRE Basics', category: 'DevOps/Cloud', duration: '2 Weeks',
      summary: 'Know what your system is doing in production and fix incidents fast — a core senior expectation.',
      learningObjectives: [
        'Instrument services with OpenTelemetry for traces, metrics and logs',
        'Build Prometheus + Grafana dashboards and meaningful alerts',
        'Define SLIs/SLOs and run blameless incident reviews'
      ],
      subtopics: st('obs', [
        'Structured Logging & Correlation IDs',
        'Metrics with Prometheus & Dashboards in Grafana',
        'Distributed Tracing with OpenTelemetry & Jaeger',
        'Alerting That Isn’t Noisy: SLIs, SLOs & Error Budgets',
        'Incident Response, On-Call & Blameless Postmortems'
      ]),
      interviewQuestions: [
        'Checkout latency doubled at 9 pm. How do you find the cause across 6 services?',
        'What is an SLO and how is it different from an SLA?',
        'Which four golden signals would you alert on?'
      ],
      milestoneProject: { title: 'Observable Microservices Stack', description: 'Add OpenTelemetry to your services, ship traces to Jaeger and metrics to Prometheus, and build a Grafana dashboard with SLO-based alerts.' },
      resources: [
        { title: 'OpenTelemetry Documentation', type: 'Docs', url: 'https://opentelemetry.io/docs/', description: 'Vendor-neutral instrumentation standard.' },
        { title: 'Prometheus: Getting Started', type: 'Docs', url: 'https://prometheus.io/docs/introduction/overview/', description: 'Metrics, PromQL and alerting.' },
        { title: 'Google SRE Book (free online)', type: 'Book/Guide', url: 'https://sre.google/sre-book/table-of-contents/', description: 'How Google runs production systems.' }
      ]
    },

    // ───────────── PHASE 6 ─────────────
    {
      id: 'p6-testing', phase: 6, title: 'Advanced Testing Strategies & Quality Assurance', category: 'Architecture/Senior', duration: '3 Weeks',
      summary: 'Establish automated testing across the pyramid (Unit, Integration, E2E) to guarantee high reliability.',
      learningObjectives: [
        'Write unit tests with mocks/stubs and sensible coverage standards (Jest/Vitest/JUnit)',
        'Build API integration tests against real databases with Testcontainers',
        'Construct E2E suites with Playwright and contract tests between services'
      ],
      subtopics: st('test', [
        'Testing Pyramid Strategy & Code Coverage Metrics',
        'Unit Testing & Dependency Mocking/Stubbing',
        'API Integration Testing with Test Databases',
        'End-to-End Automation with Playwright / Cypress',
        'Consumer-Driven Contract Testing (Pact)',
        'Load & Performance Testing (k6 / JMeter) & TDD Practice'
      ]),
      interviewQuestions: [
        'What would you NOT unit-test, and why?',
        'Your E2E suite is flaky. How do you fix it rather than retry it?',
        'How do contract tests let two teams deploy independently?'
      ],
      milestoneProject: { title: 'Full-Stack Test Automation Suite', description: 'Unit, integration (Testcontainers), contract (Pact) and E2E (Playwright) tests plus a k6 load test wired into CI.' },
      resources: [
        { title: 'Full Stack Open: Testing', type: 'Interactive Course', url: 'https://fullstackopen.com/en/part5', description: 'Testing React apps and Node.js backends.' },
        { title: 'Playwright Documentation', type: 'Docs', url: 'https://playwright.dev/', description: 'Modern end-to-end testing.' },
        { title: 'Testing JavaScript: Kent C. Dodds Blog', type: 'Book/Guide', url: 'https://kentcdodds.com/blog', description: 'Free articles on testing philosophy and practice.' },
        { title: 'Grafana k6 Docs', type: 'Docs', url: 'https://grafana.com/docs/k6/latest/', description: 'Scriptable load testing.' }
      ]
    },
    {
      id: 'p6-clean-code', phase: 6, title: 'Clean Code, SOLID & Design Patterns', category: 'Architecture/Senior', duration: '2 Weeks',
      summary: 'Write code other engineers can change safely — the thing seniors are judged on in every code review.',
      learningObjectives: [
        'Apply SOLID, DRY, KISS and YAGNI with judgement rather than dogma',
        'Recognise and use the GoF patterns that appear in real code (Strategy, Factory, Adapter, Observer…)',
        'Refactor legacy code safely with tests as a safety net'
      ],
      subtopics: st('clean', [
        'SOLID Principles with Real Examples',
        'Creational Patterns: Factory, Builder, Singleton (and its pitfalls)',
        'Structural Patterns: Adapter, Decorator, Facade, Proxy',
        'Behavioral Patterns: Strategy, Observer, Command, Chain of Responsibility',
        'Refactoring Techniques & Code Smells',
        'Front-End Patterns: Composition, Hooks, Container/Presentational'
      ]),
      interviewQuestions: [
        'Show how the Open/Closed principle applies to adding a new payment method.',
        'When is a design pattern over-engineering?',
        'How do you refactor a 2,000-line service class nobody wants to touch?'
      ],
      milestoneProject: { title: 'Legacy Refactor Kata', description: 'Take a messy open-source module (or the Gilded Rose kata), add characterization tests, then refactor it with patterns, documenting each step.' },
      resources: [
        { title: 'Refactoring.Guru', type: 'Book/Guide', url: 'https://refactoring.guru/design-patterns', description: 'Illustrated design patterns and refactorings with code.' },
        { title: 'Patterns.dev', type: 'Book/Guide', url: 'https://www.patterns.dev/', description: 'Free book on JS/React design and rendering patterns.' },
        { title: 'Gilded Rose Refactoring Kata', type: 'Interactive Course', url: 'https://github.com/emilybache/GildedRose-Refactoring-Kata', description: 'Classic refactoring exercise in 40+ languages.' }
      ]
    },
    {
      id: 'p6-sysdesign', phase: 6, title: 'Distributed Systems Design & Scalability', category: 'Architecture/Senior', duration: '6 Weeks',
      summary: 'Master system design principles to architect fault-tolerant systems handling high throughput.',
      learningObjectives: [
        'Master CAP theorem, consistent hashing, partitioning, and load balancing',
        'Design caching layers and message pipelines with clear trade-offs',
        'Communicate a design end-to-end in 45 minutes with numbers and diagrams'
      ],
      subtopics: st('sys', [
        'System Design Fundamentals, CAP Theorem & Load Balancers',
        'Distributed Caching Strategies with Redis & Invalidation',
        'Message Queues (Kafka/RabbitMQ) & Event-Driven Architecture',
        'Database Sharding, Replication & Distributed Transactions',
        'Back-of-the-Envelope Estimation & Capacity Planning',
        'Consistency Models, Consensus (Raft) & Idempotency at Scale',
        'Practice Designs: URL Shortener, Notification System, Rate Limiter, Chat'
      ]),
      interviewQuestions: [
        'Design an SMS/email notification system for 50,000 events per second.',
        'Design a prepaid balance service that never lets a balance go negative.',
        'Design a rate limiter shared across 20 API gateway instances.'
      ],
      milestoneProject: { title: 'Telecom High-Throughput Notification Engine Architecture', description: 'Write an architecture proposal with diagrams for a system handling 50,000 SMS/Email events per second with queues, caching, retries and observability.' },
      resources: [
        { title: 'The System Design Primer', type: 'Book/Guide', url: 'https://github.com/donnemartin/system-design-primer', description: 'The premier open-source system design guide.' },
        { title: 'Hello Interview: System Design in a Hurry', type: 'Book/Guide', url: 'https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction', description: 'Free, dense interview-focused system design course.' },
        { title: 'ByteByteGo Blog', type: 'Book/Guide', url: 'https://blog.bytebytego.com/', description: 'Free visual breakdowns of architecture patterns.' }
      ]
    },
    {
      id: 'p6-ai-eng', phase: 6, title: 'AI-Assisted Engineering & LLM Features', category: 'Architecture/Senior', duration: '2 Weeks',
      summary: 'Use AI coding tools productively and ship LLM-powered features (support assistants, search) responsibly.',
      learningObjectives: [
        'Use AI coding assistants for speed while reviewing output critically',
        'Integrate an LLM API with streaming, tool use and structured output',
        'Build retrieval-augmented generation (RAG) with guardrails and evaluation'
      ],
      subtopics: st('ai', [
        'Effective AI Coding Workflows & Reviewing AI-Written Code',
        'LLM APIs: Prompts, Streaming, Tool Use & JSON Output',
        'Embeddings, Vector Search & RAG',
        'Guardrails, Prompt Injection & Data Privacy',
        'Evaluating & Monitoring LLM Features (cost, latency, quality)'
      ]),
      interviewQuestions: [
        'How would you add an AI assistant that answers billing questions without leaking customer data?',
        'How do you test a feature whose output is not deterministic?',
        'When is RAG a better choice than fine-tuning?'
      ],
      milestoneProject: { title: 'Telecom FAQ Assistant', description: 'A RAG chatbot over public plan/FAQ documents with streaming answers, source citations, prompt-injection defences and an evaluation set.' },
      resources: [
        { title: 'DeepLearning.AI Short Courses', type: 'Video/Course', url: 'https://www.deeplearning.ai/short-courses/', description: 'Free 1–2 hour courses on LLM apps, RAG and agents.' },
        { title: 'Claude Developer Docs', type: 'Docs', url: 'https://docs.claude.com/', description: 'Prompting, tool use and API guides.' },
        { title: 'OWASP Top 10 for LLM Applications', type: 'Docs', url: 'https://genai.owasp.org/llm-top-10/', description: 'Security risks specific to LLM features.' }
      ]
    },

    // ───────────── PHASE 7 ─────────────
    {
      id: 'p7-telecom', phase: 7, title: 'Telecom Domain: BSS/OSS, TM Forum Open APIs & Digital Channels', category: 'Career', duration: '2 Weeks',
      summary: 'Speak the language of the business. Knowing how a telco sells, bills and provisions makes you far more effective — and stands out in interviews.',
      learningObjectives: [
        'Explain BSS vs OSS and the main systems: CRM, product catalogue, ordering, billing, charging, provisioning',
        'Read TM Forum Open API specs (e.g. Product Catalog TMF620, Product Ordering TMF622, Customer Bill TMF678)',
        'Map customer journeys (onboarding, plan change, top-up, bill payment) to the systems behind them'
      ],
      subtopics: st('tel', [
        'BSS vs OSS: CRM, Catalogue, Ordering, Billing & Charging',
        'Prepaid vs Postpaid, Rating & Online Charging Basics',
        'TM Forum Open APIs & the Open Digital Architecture (ODA)',
        'Customer Journeys in Self-Care Apps & Web Portals',
        'Mobile Money, Payments & Regulatory Basics (KYC, data privacy)',
        '4G/5G, eSIM & Network Concepts a Developer Should Know'
      ]),
      interviewQuestions: [
        'Walk me through what systems are touched when a customer changes their mobile plan in the app.',
        'Why would an operator standardise on TM Forum Open APIs?',
        'How would you design idempotent top-up processing for a mobile wallet?'
      ],
      milestoneProject: { title: 'Mini Product Catalogue & Ordering API', description: 'Implement a simplified TMF620-style catalogue and TMF622-style ordering API using the public Swagger specs, with a React plan-change journey on top.' },
      resources: [
        { title: 'TM Forum Open API Table', type: 'Docs', url: 'https://www.tmforum.org/oda/open-apis/table', description: 'List of standard telecom APIs. Some downloads need a free account or membership.', note: 'Partly free' },
        { title: 'TM Forum Open API specs on GitHub', type: 'Docs', url: 'https://github.com/tmforum-apis', description: 'Swagger/OpenAPI files and reference implementations (Apache 2.0).' },
        { title: 'Vodafone Careers (VOIS Egypt roles)', type: 'Book/Guide', url: 'https://opportunities.vodafone.com/', description: 'Read current job descriptions to keep this roadmap aligned.' }
      ]
    },
    {
      id: 'p7-agile', phase: 7, title: 'Agile Delivery, Jira & Working in Squads', category: 'Career', duration: '1 Week',
      summary: 'VOIS teams work in agile squads with product owners, UX, QA and DevOps. Learn to estimate, plan and deliver predictably.',
      learningObjectives: [
        'Work within Scrum and Kanban: ceremonies, artifacts and roles',
        'Break epics into stories with clear acceptance criteria and estimates',
        'Use Jira boards, workflows and definitions of done effectively'
      ],
      subtopics: st('agile', [
        'Scrum Roles, Events & Artifacts',
        'Kanban, WIP Limits & Flow Metrics',
        'Writing User Stories & Acceptance Criteria (Given/When/Then)',
        'Estimation: Story Points, Planning Poker & Slicing Work',
        'Jira Boards, Workflows & Reporting'
      ]),
      interviewQuestions: [
        'The sprint goal is at risk on day 6 of 10. What do you do?',
        'How do you estimate work you have never done before?',
        'How do you push back on a product owner without damaging the relationship?'
      ],
      milestoneProject: { title: 'Plan Your Own Product', description: 'Run your portfolio project as a mini-Scrum: backlog, sprint goals, a free Jira board and a short retro note each sprint.' },
      resources: [
        { title: 'The Scrum Guide', type: 'Docs', url: 'https://scrumguides.org/scrum-guide.html', description: 'The official, short definition of Scrum.' },
        { title: 'Atlassian Agile Coach', type: 'Book/Guide', url: 'https://www.atlassian.com/agile', description: 'Free guides on Scrum, Kanban and Jira.' }
      ]
    },
    {
      id: 'p6-leadership', phase: 7, title: 'Technical Leadership & English Communication', category: 'Architecture/Senior', duration: 'Continuous (4-7 YOE Bridge)',
      summary: 'Develop technical communication, architectural proposal writing, code review standards, mentoring and English fluency required for senior roles.',
      learningObjectives: [
        'Write clear Architecture Decision Records (ADRs) and design documents in English',
        'Conduct constructive code reviews focusing on security, performance, and maintainability',
        'Mentor juniors, lead technical discussions and collaborate across teams'
      ],
      subtopics: st('lead', [
        'Writing Architecture Decision Records (ADRs)',
        'Code Review Excellence & Mentorship Guidelines',
        'English Technical Writing & Presentation Skills',
        'Agile/Scrum Project Estimation & Technical Debt Management',
        'Leading Technical Discussions & Disagreeing Constructively',
        'Stakeholder Communication: Explaining Tech to Non-Technical People'
      ]),
      interviewQuestions: [
        'Tell me about a technical decision you made that turned out wrong. What did you learn?',
        'How do you give feedback on a pull request from a more senior colleague?',
        'How do you convince a product owner to spend a sprint on technical debt?'
      ],
      milestoneProject: { title: 'Senior Engineering Portfolio & Architecture Defense', description: 'Document an end-to-end architecture proposal in clear English markdown, detailing trade-offs, diagrams, and risks — then present it in a recorded 10-minute talk.' },
      resources: [
        { title: 'Google Technical Writing Courses', type: 'Interactive Course', url: 'https://developers.google.com/tech-writing', description: 'Free courses to improve technical English writing.' },
        { title: 'Architecture Decision Records', type: 'Book/Guide', url: 'https://adr.github.io/', description: 'Standard framework for documenting decisions.' },
        { title: 'Google Engineering Practices: Code Review', type: 'Book/Guide', url: 'https://google.github.io/eng-practices/review/', description: 'How Google reviews code, for reviewers and authors.' },
        { title: 'BBC Learning English', type: 'Video/Course', url: 'https://www.bbc.co.uk/learningenglish/', description: 'Free English for work, pronunciation and grammar.' }
      ]
    },

    // ───────────── PHASE 8 ─────────────
    {
      id: 'p8-portfolio', phase: 8, title: 'Portfolio, CV, LinkedIn & GitHub Presence', category: 'Career', duration: '2 Weeks',
      summary: 'Turn your milestone projects into proof. Recruiters spend under a minute on a CV — make it count.',
      learningObjectives: [
        'Write a one-to-two page CV with impact-focused bullets (action, scope, measurable result)',
        'Present 2–3 flagship projects with live demos, READMEs and architecture diagrams',
        'Optimise LinkedIn and GitHub so recruiters searching for "Java React" or "Node React" find you'
      ],
      subtopics: st('cv', [
        'Impact-Driven CV Bullets & ATS-Friendly Formatting',
        'Choosing & Polishing 2–3 Flagship Projects',
        'GitHub Profile README, Pinned Repos & Clean Commit History',
        'LinkedIn Headline, About Section & Skills Keywords',
        'Personal Portfolio Site with Case Studies',
        'Referrals, Networking & Applying Through Official Vodafone Careers'
      ]),
      interviewQuestions: [
        'Walk me through the architecture of the project you are most proud of.',
        'What would you change about that project if you started again?',
        'Why Vodafone / VOIS, and why this team?'
      ],
      milestoneProject: { title: 'Job-Ready Portfolio Pack', description: 'A tailored CV, LinkedIn profile, GitHub profile README and portfolio site featuring your telecom portal, billing microservice and notification-engine design.' },
      resources: [
        { title: 'Tech Interview Handbook: Resume', type: 'Book/Guide', url: 'https://www.techinterviewhandbook.org/resume/', description: 'Free guide to software engineering CVs.' },
        { title: 'GitHub Docs: Profile README', type: 'Docs', url: 'https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme', description: 'Set up your GitHub profile page.' },
        { title: 'Vodafone Careers', type: 'Book/Guide', url: 'https://opportunities.vodafone.com/', description: 'Apply only through the official site to avoid job scams.' }
      ]
    },
    {
      id: 'p8-interviews', phase: 8, title: 'Interview Preparation: Coding, System Design & Behavioral', category: 'Career', duration: '4 Weeks',
      summary: 'Rehearse every round you will face: online assessment, live coding, technical deep-dive, system design and behavioral/HR.',
      learningObjectives: [
        'Solve medium coding problems under time pressure while thinking aloud',
        'Run a structured 45-minute system design interview from requirements to deep-dives',
        'Answer behavioral questions with the STAR method using real stories'
      ],
      subtopics: st('int', [
        'Online Assessments & Timed Coding Practice',
        'Live Coding: Thinking Aloud, Testing & Edge Cases',
        'Stack Deep-Dive Q&A (Java/Spring or Node, React, SQL)',
        'System Design Mock Interviews',
        'Behavioral Stories with STAR (8–10 prepared stories)',
        'Salary Negotiation & Offer Evaluation'
      ]),
      interviewQuestions: [
        'Tell me about a time you handled a production incident.',
        'Tell me about a conflict with a teammate and how you resolved it.',
        'What are your salary expectations? (Practise a researched range.)'
      ],
      milestoneProject: { title: 'Mock Interview Loop', description: 'Do at least 6 mock interviews (2 coding, 2 system design, 2 behavioral) with peers or free platforms, and log feedback and fixes after each.' },
      resources: [
        { title: 'Tech Interview Handbook', type: 'Book/Guide', url: 'https://www.techinterviewhandbook.org/', description: 'End-to-end free guide to tech interviews.' },
        { title: 'Tech Interview Handbook: Behavioral', type: 'Book/Guide', url: 'https://www.techinterviewhandbook.org/behavioral-interview/', description: 'Common questions and the STAR format.' },
        { title: 'Tech Interview Handbook: Mock Interviews', type: 'Interactive Course', url: 'https://www.techinterviewhandbook.org/mock-interviews/', description: 'Where to find free and paid mock interviews.' }
      ]
    }
  ];
  return nodes.map(n => ({ ...n, phaseTitle: phaseTitle(n.phase) }));
};

// What current VOIS Egypt postings ask for (Oct 2025 – 2026 search results).
export const JOB_INSIGHTS = {
  updated: 'Nov 2026',
  stacks: [
    { stack: 'Java + Spring Boot + React', freq: 'Most common', note: 'Several "Senior Full Stack (Java + ReactJs)" and Tech Lead roles' },
    { stack: 'Java + React + Node.js', freq: 'Common', note: 'Full Stack Development Team roles' },
    { stack: 'React + Node.js', freq: 'Common', note: 'Senior Software Developer (ReactJS + NodeJS)' },
    { stack: 'React + Golang', freq: 'Occasional', note: 'Senior Fullstack (Golang + ReactJS)' },
    { stack: 'React / Next.js front-end focus', freq: 'Occasional', note: 'Web Applications team: performance, KPIs and SEO' }
  ],
  experience: 'Usually 4–8 years of full-stack experience; Tech Lead roles ask for 7+.',
  tools: ['Git', 'Jenkins', 'JIRA', 'SonarQube', 'Microservices', 'REST/JSON', 'Agile squads', 'Hybrid working'],
  advice: 'Java/Spring Boot + React opens the most VOIS doors. Node.js is a strong second. Whatever track you pick, the Spring Boot module in Phase 3 is worth doing.'
};
