# Project Catalog

**Akshat Darshi** — GitHub [`milliondreamsblog`](https://github.com/milliondreamsblog) · X [`@darshi_akshat`](https://x.com/darshi_akshat) · [milliondreams.vercel.app](https://milliondreams.vercel.app)

Akshat is a backend-heavy full-stack and GenAI/AI-agent engineer — a B.Tech CSE (AI specialization) graduate of UIET, CSJM University (convocation Jul 9, 2026), currently in the Founder's Office at Bricx and previously Software Engineer at Tracks & Towers Infratech (Hyderabad), with prior stints at IIT-Kanpur-funded climate-tech startup ClimAgro Analytics and an ML research internship at MANIT. His portfolio (60+ repositories across nine categories) leans strongly toward shipping production-grade SaaS platforms and AI agents, with TypeScript as the dominant language, followed by JavaScript, Python, Java, and Go. The work spans a wide domain range — construction/real-estate operations, content/AI, restaurant and general e-commerce, spirituality/bhakti, climate/ESG, fintech, education, and robotics-event platforms — and is backed by an IEEE publication in transfer-learning-based traffic-sign recognition (GIEST 2024), 2,220 GitHub contributions in the last year, and 616 solved DSA/CP problems on Codolio.

---

## Flagship / Production

**BuildInfra** — Construction Project Management Platform
- Internal operations platform for a $2B real-estate portfolio handling project tracking, approvals, payroll automation, and field workflows.
- **Domain:** construction / real-estate operations
- **Stack:** Next.js · Golang · TypeScript · React Native · AWS
- **Live:** https://app.buildenfra.in
- **Why it matters:** 1,000+ users (scaled from 120+ in early 2026), $2B portfolio managed, and a background job system generating 700+ payroll PDFs/month; built at his current role at Tracks & Towers Infratech, where real-time approval/status workflows cut coordination delays by 40%.

**Cadence** — Content Intelligence Engine
- Platform that ingests, analyzes, and orchestrates content workflows — turning unstructured inputs into structured, queryable insight.
- **Domain:** content / AI
- **Stack:** Next.js · TypeScript · GenAI · Vercel
- **Live:** https://web-app-self-mu.vercel.app
- **Why it matters:** A production GenAI pipeline that converts raw content into structured intelligence.

**Bawarchie** — QR Restaurant Ordering System
- SaaS handling the complete order lifecycle — menu discovery → UPI/card payment → kitchen dashboard — with no app download required.
- **Domain:** e-commerce / restaurant-tech
- **Stack:** Next.js · PostgreSQL · Razorpay · TypeScript · Tailwind
- **Live:** https://www.bawarchie.com (source: `github.com/milliondreamsblog/orderbyqr`)
- **Why it matters:** 50+ restaurants onboarded, 40% faster table turnover, and 100% order accuracy.

**BrandVoiceAgent** — AI Brand-Voice Critic
- AI-powered critic that scores social drafts against a 19-rule voice system, paired with a training game, an approved-content library, and a review queue.
- **Domain:** content / AI (AI agent)
- **Stack:** TypeScript · Next.js 15 · Anthropic Claude · Vercel Blob · TanStack Table
- **Live** (URL not listed in source).
- **Why it matters:** Enforces brand voice at scale through a structured, agentic review workflow rather than ad-hoc human review.

**Contract-Risk.ai (AndhaKanoon)** — AI Contract Analysis
- Detects predatory clauses in Indian freelance contracts against the Indian Contract Act and generates a 0–100 risk score.
- **Domain:** legal-tech (AI agent)
- **Stack:** Next.js 15 · TypeScript · Tailwind CSS v4 · Google Gemini 2.0 Flash · ChromaDB · SQLite · Tesseract.js · shadcn/ui
- **Live** (URL not listed in source).
- **Why it matters:** RAG-grounded legal reasoning against statute plus OCR document intake — applied AI on a real regulatory surface.

**RoboRumble 3.0** — Kanpur's Largest Tech-Event Platform
- Full competition platform with registration, in-app payments, live team lobbies, find-a-teammate, and competition-specific rooms.
- **Domain:** robotics / events
- **Stack:** Next.js · TypeScript · real-time · payments · Tailwind
- **Live:** https://roborumble.in (repo: `Roborumble3.0`)
- **Why it matters:** 30,000+ page visits, 1,000+ registrations, and ₹100,000+ processed.

**Elvyn-Chess** — Chess Coaching SaaS
- Web + mobile clients letting students, coaches, and admins manage classes and schedules on a shared backend.
- **Domain:** education
- **Stack:** TypeScript · Turborepo · Next.js 16 · tRPC · Expo · Supabase · Drizzle ORM
- **Live** (URL not listed in source).
- **Why it matters:** A multi-client (web + mobile) monorepo SaaS with role-based flows across three user types.

**Kirtanam** — Video-Lecture Platform for Ashram Communities
- YouTube-style personalized video-lecture platform for monastic/ashram communities with admin controls, attendance tracking, and analytics.
- **Domain:** spirituality / bhakti
- **Stack:** Next.js 16 · React 19 · TypeScript · Supabase · Tailwind CSS v4 · TanStack Query · Capacitor · YouTube Data API
- **Live** — deployed on both web and Android.
- **Why it matters:** Cross-platform delivery (web + Android via Capacitor) with attendance and analytics baked in.

**ProjectManger** — Enterprise Project Management (MERN)
- Production-grade project-management platform for multi-team enterprises.
- **Domain:** productivity
- **Stack:** React 19 · Node.js · Express · MongoDB · D3.js · Pusher · Turborepo
- **Live** (URL not listed in source).
- **Why it matters:** Enterprise-grade features — RBAC, audit logging, real-time notifications, and D3 dependency visualizations.

**ResumeAI** — Intelligent Resume Optimizer
- GenAI coach that analyzes 50+ dimensions (skills gap, tone, ATS keyword density) against a live job description.
- **Domain:** productivity / careers (AI agent)
- **Stack:** Next.js 15 · TypeScript · GenAI · Hugging Face · Framer Motion · Tailwind
- **Live:** https://resume-ai-sigma-lime.vercel.app (source: `github.com/milliondreamsblog/Resume_AI`)
- **Why it matters:** 98% parser accuracy, 40% faster LLM responses, and handles files up to 10MB.

**CMO_agent** — Weekly Content-Intelligence Agent
- AI agent that finds top X/Twitter posts, analyzes why they resonate, and generates on-brand post ideas and briefs.
- **Domain:** content / AI (AI agent)
- **Stack:** Node.js · JavaScript · Claude AI · Next.js
- **Live** (URL not listed in source).
- **Why it matters:** Closes the loop from trend mining to on-brand ideation.

**EvolveSanga** — NGO Platform (Section 8 Nonprofit)
- Production website for a registered NGO handling donation flows, volunteer registration, and cause campaigns with an accessible, responsive design.
- **Domain:** nonprofit / community
- **Stack:** Next.js · TypeScript · Tailwind · Vercel
- **Live:** https://evolve-sanga.vercel.app
- **Why it matters:** 9+ page routes and 3 cause campaigns running live for a registered nonprofit.

**Talk2PDF** — Agentic Document Q&A
- RAG system with pluggable LLM and vector-store backends for interrogating large PDFs with multi-step reasoning.
- **Domain:** content / AI (AI agent)
- **Stack:** Python · LangChain · FastAPI · OpenAI (RAG · Vector DB · OCR)
- **Source:** `github.com/milliondreamsblog/AskyourPDF`
- **Why it matters:** His projects page reports 500+ weekly users, 60% less dev effort, and a modular architecture. (Repository status is otherwise catalogued as repo-only.)

**EHM Platform** — ESG SaaS for ClimAgro Analytics
- ESG SaaS platform for ClimAgro Analytics.
- **Domain:** climate / ESG
- **Stack:** Next.js · Spring Boot · PostgreSQL · TypeScript
- **Live:** https://ehm-pi.vercel.app
- **Why it matters:** Ties directly to his ClimAgro Analytics work, where he shipped ML-backed climate-risk dashboards across 50+ regions.

---

## By Category

### AI Agents
- **ContentGenerationAI** — Voice-mining content engine that learns a person's writing style from their public corpus and drafts new posts with strict anti-fabrication grounding plus a Next.js review console. *(TypeScript, Node.js, Next.js, Playwright, Neon Postgres, Claude/LLM · repo-only)*
- **Aksmap** — Personal job-search automation system built as a Turborepo monorepo with shared libraries and deployable apps. *(TypeScript, Node.js 20+, pnpm, Turborepo · repo-only)*

### Full-Stack SaaS
- **Bawarchi** — Privacy-preserving multi-tenant restaurant ordering platform using portable taste vectors and RAG for cross-restaurant conversational recommendations. *(Next.js, MongoDB Atlas Vector Search, Gemini embeddings, Razorpay · repo-only)*
- **Planny** — Monorepo RFI (Request for Inspection) platform with an Expo mobile app and Node/Prisma backend for construction inspection workflows. *(React Native, Expo, NestJS/Express, Prisma, PostgreSQL, Supabase, Redis · repo-only)*
- **Tasky** — Full-stack Kanban task-management portal with drag-and-drop, filtering, and role-based access (user/admin). *(React, Vite, TanStack Query, NestJS, MongoDB, JWT · repo-only)*
- **WhatsApp_review_System** — WhatsApp bot that collects product reviews via Twilio and displays them in a React dashboard. *(FastAPI, Python, Twilio, Supabase, React, Tailwind · repo-only)*
- **NextEHM** — Next.js full-stack rebuild of the EHM blog/content platform, mid-migration from an older structure. *(Next.js, JavaScript, TypeScript, React, Node.js · repo-only)*
- **EHM_FT** — Earlier full-stack EHM iteration with separate backend/frontend and heavy knowledge-transfer documentation. *(JavaScript, TypeScript, Node.js, CSS, HTML · repo-only)*

### Web Apps
- **GangaTirtham** — Premium digital cultural archive centred on the river Ganga with strict design/performance standards and a planned donation store. *(Next.js 15, Sanity CMS, Neon, Razorpay · live)*
- **gangatiramV2** — Digital heritage platform documenting the Ganges' 2,525 km journey through 75 sacred sites, with an interactive map and cultural archives. *(React 18, Vite, Tailwind, Framer Motion · live)*
- **milliondreams** — Personal portfolio with a terminal-style "Agent Mode", a lofi player, and a neural-network simulation. *(Next.js 15, Framer Motion, Tailwind · live)*
- **PortfolioV2** — Portfolio with 8 case studies, a DB-backed visitor-card system, and animated scenes on Cloudflare edge. *(Astro 5, Cloudflare Workers/D1, Tailwind v4, GSAP · repo-only)*
- **Akshat_Darshi_CSEAI26** — Student portfolio built on a React + Vite starter. *(React, Vite, JavaScript · live)*
- **neuAnchor** — Education/career marketing site (academies, courses, news) with maps and an embedded AI chatbot. *(React, Vite, Tailwind, React Router, Leaflet · live)*
- **BST_Visualiser** — Interactive Binary Search Tree visualizer for learning data structures. *(React, TypeScript, CSS · live)*
- **UIETZILLA** — Student event-management system for a college (UIET). *(JavaScript, Vite, Tailwind, Node.js · live)*
- **Live_Ecom** — Live-streaming commerce platform with product streams, chat, reactions, polls, and real-time coupons. *(React, Vite, Socket.IO, WebRTC, Express · repo-only)*
- **PujaPath_Ecom** — React + TypeScript e-commerce storefront for PujaPath. *(React, TypeScript, Vite · live)*
- **Gifts_E-Commerce** — Gifts e-commerce storefront. *(React, Vite, JavaScript · live)*
- **QuickPay** — Full-stack PayTM-style payments/wallet clone with separate backend and frontend. *(Node.js, Express, React, Docker · repo-only)*
- **Uni_expense** — AI-powered university expense manager. *(React, Vite, Gemini API · live)*
- **midassafe** — "Midas Safe" wealth/savings web app (live URL currently 404s). *(React, JavaScript · live)*
- **Climagro** — Climate/agri-tech web app with Render/Vercel/Docker deploy configs. *(HTML, PHP, JavaScript, Docker · repo-only)*
- **EHM** — Corporate/marketing website for ClimAgro (EHM). *(Next.js, TypeScript, Tailwind · live)*
- **emailBroadcaster** — Full-stack bulk email broadcasting tool with a dedicated backend. *(TypeScript, React, Node backend · repo-only)*
- **Bhakti_sastri** — Web app for the Bhakti Sastri spiritual-education course. *(React, Vite, JavaScript · live)*
- **RoboRumble2.0** — Robotics-event / robo-combat-themed web app. *(Vue.js, Vite, Tailwind · live)*

### Backend / APIs
- **PujaPath-Backend** — Node/MongoDB backend for the PujaPath puja e-commerce platform with JWT auth and Razorpay payments. *(Node.js, MongoDB, JWT, Razorpay · repo-only)*
- **RBAC_Authentication** — Role-based access-control system handling registration, login, and session management (featured on his projects page as "RBAC Auth"). *(Node.js, Express, MongoDB, Mongoose · repo-only)*
- **Ecommerce_backend** — Java backend service for an e-commerce application. *(Java · repo-only)*

### ML Research
- **Engram-s-N-gram** — Research project (Engram) exploring conditional memory via modernized N-gram embeddings and MoE for efficient LLM knowledge lookup, with a paper and executable demos. *(Python, PyTorch, NumPy, Transformers, SymPy, TeX · repo-only)*

### Libraries / Tools
- **akshattoast** — Customizable React toast-notification component library (published to npm as `react-toast-popup`) with positions, animations, and variants. *(TypeScript, React, Rollup · repo-only)*

### Hackathon
- **FOSSHACK** — `aibotchat`: a plug-in AI chat UI component library for React/Next.js supporting OpenAI, Gemini, Cohere, and LangGraph backends. *(Next.js, React, JavaScript · live)*

---

## Full Repository Index

| Repo | Category | Domain | Stack | Status |
|------|----------|--------|-------|--------|
| Akshat_Darshi_CSEAI26 | web-app | portfolio | React, Vite, JavaScript, CSS | live |
| Aksmap | ai-agent | productivity | TypeScript, Node.js 20+, pnpm, Turborepo | repo-only |
| AskyourPDF (Talk2PDF) | ai-agent | content/AI | Python, FastAPI, RAG, Vector DB, OCR | repo-only |
| akshattoast | library-tool | devtools | TypeScript, React, CSS, Rollup, npm | repo-only |
| Bawarchi | fullstack-saas | ecommerce | Next.js, TypeScript, MongoDB Atlas Vector Search, Gemini embeddings, Razorpay | repo-only |
| Bawarchie | fullstack-saas | ecommerce | Next.js, PostgreSQL, Razorpay, TypeScript, Tailwind | live |
| Bhakti_sastri | web-app | spirituality/bhakti | React, Vite, JavaScript | live |
| BrandVoiceAgent | ai-agent | content/AI | TypeScript, Next.js 15, Anthropic Claude, Vercel Blob, TanStack Table | live |
| BST_Visualiser | web-app | education | React, TypeScript, CSS, Vercel | live |
| BuildInfra | fullstack-saas | construction/real-estate | Next.js, Golang, TypeScript, React Native, AWS | live |
| Cadence | ai-agent | content/AI | Next.js, TypeScript, GenAI, Vercel | live |
| Climagro | web-app | climate | HTML, PHP, JavaScript, CSS, Docker | repo-only |
| Climatix | web-app | climate | TypeScript, React, Vite, Gemini API | repo-only |
| CMO_agent | ai-agent | content/AI | Node.js, JavaScript, Claude AI, Next.js | live |
| CodesAi | learning | misc | Python | repo-only |
| ContentGenerationAI | ai-agent | content/AI | TypeScript, Node.js, Next.js, Playwright, Neon Postgres, Claude/LLM | repo-only |
| Contract-Risk.ai | ai-agent | legal-tech | Next.js 15, TypeScript, Tailwind CSS v4, Gemini 2.0 Flash, ChromaDB, SQLite, Tesseract.js, shadcn/ui | live |
| Ecommerce_backend | backend-api | ecommerce | Java | repo-only |
| EHM | web-app | climate | Next.js, TypeScript, Tailwind CSS | live |
| EHM Platform | fullstack-saas | climate | Next.js, Spring Boot, PostgreSQL, TypeScript | live |
| EHM_FT | fullstack-saas | content/AI | JavaScript, TypeScript, Node.js, CSS, HTML | repo-only |
| Elvyn-Chess | fullstack-saas | education | TypeScript, Turborepo, Next.js 16, tRPC, Expo, Supabase, Drizzle ORM | live |
| emailBroadcaster | web-app | productivity | TypeScript, React, HTML/CSS, Node backend | repo-only |
| Engram-s-N-gram | ml-research | ml-research | Python, PyTorch, TeX, NumPy, Transformers, SymPy | repo-only |
| EvolveSanga | web-app | spirituality/bhakti | Next.js, TypeScript, React, Vercel | live |
| FOSSHACK | hackathon | content/AI | Next.js, React, JavaScript, CSS | live |
| gangatiramV2 | web-app | spirituality/bhakti | TypeScript, React 18, Vite, Tailwind CSS, Framer Motion | live |
| GangaTirtham | web-app | spirituality/bhakti | TypeScript, Next.js 15, Tailwind CSS v4, Sanity CMS, Neon, Razorpay | live |
| Gifts_E-Commerce | web-app | ecommerce | React, Vite, JavaScript | live |
| Kirtanam | fullstack-saas | spirituality/bhakti | Next.js 16, React 19, TypeScript, Supabase, Tailwind CSS v4, TanStack Query, Capacitor, YouTube Data API | live |
| LeadFlow-AI | config-misc | misc | — | repo-only |
| leetcodedaily | learning | education | Java | repo-only |
| Live_Ecom | web-app | ecommerce | React, Vite, Socket.IO, WebRTC, Express | repo-only |
| midassafe | web-app | fintech | JavaScript, React, HTML, CSS, Vercel | live |
| milliondreams | web-app | portfolio | Next.js 15, TypeScript, Framer Motion, Tailwind CSS | live |
| misinformation_agent | ai-agent | content/AI | Python, Google ADK | repo-only |
| neuAnchor | web-app | education | React, Vite, Tailwind CSS, React Router, Leaflet, AI chatbot | live |
| NextEHM | fullstack-saas | content/AI | Next.js, JavaScript, TypeScript, React, Node.js | repo-only |
| NextJS_FullStackAPP | learning | devtools | Next.js, TypeScript, Prisma | repo-only |
| pack-lib | library-tool | devtools | TypeScript, JavaScript, Rollup | repo-only |
| Planny | fullstack-saas | productivity | React Native, Expo, NestJS/Express, TypeScript, Prisma, PostgreSQL, Supabase, Redis | repo-only |
| PortfolioV2 | web-app | portfolio | Astro 5, TypeScript, Cloudflare Workers, Cloudflare D1, Tailwind CSS v4, GSAP, pnpm | repo-only |
| ProjectManger | fullstack-saas | productivity | JavaScript, React 19, Node.js, Express, MongoDB, D3.js, Pusher, Turborepo | live |
| PujaPath-Backend | backend-api | spirituality/bhakti | Node.js, JavaScript, MongoDB, JWT, Razorpay | repo-only |
| PujaPath_Ecom | web-app | ecommerce | React, TypeScript, Vite, Vercel | live |
| QuickPay | web-app | fintech | JavaScript, Node.js, Express, React, Docker | repo-only |
| RBAC_Authentication | backend-api | devtools | Node.js, Express, MongoDB, Mongoose, JavaScript | repo-only |
| Resume_AI (ResumeAI) | ai-agent | productivity | Next.js, TypeScript, Hugging Face, Vercel | live |
| Roborumble3.0 (RoboRumble 3.0) | web-app | robotics | Next.js 16, React 19, TypeScript, Tailwind CSS, Sass, Vercel | live |
| RoboRumble2.0 | web-app | robotics | Vue.js, Vite, Tailwind CSS, JavaScript, Vercel | live |
| Sarang | backend-api | content/AI | Node.js, Express.js, JavaScript | repo-only |
| schedule | web-app | productivity | React, Vite, JavaScript, CSS | live |
| SignDoc | config-misc | legal-tech | — | repo-only |
| Tasky | fullstack-saas | productivity | React, Vite, TanStack Query, NestJS, MongoDB, JWT | repo-only |
| UIETZILLA | web-app | education | JavaScript, Vite, Tailwind CSS, Node.js, Vercel | live |
| Uni_expense | web-app | fintech | TypeScript, React, Vite, Gemini API | live |
| websiteVIsitorDashboard | web-app | analytics | TypeScript, Node.js | repo-only |
| WhatsApp_review_System | fullstack-saas | productivity | FastAPI, Python, Twilio, Supabase, React, TypeScript, Tailwind CSS | repo-only |
| Zerodha_cal | web-app | fintech | HTML, Vercel | live |

*Notes: "Bawarchie" (live, PostgreSQL/Razorpay QR ordering) and "Bawarchi" (repo-only, MongoDB Atlas Vector Search + RAG) are distinct repositories. "EHM", "EHM_FT", "NextEHM", and the deployed "EHM Platform" are separate entries in the ClimAgro/EHM family. BuildInfra, Cadence, Bawarchie, and EHM Platform are added from his production projects page and are not part of the raw repository scan.*

---
*Generated 2026-07-02 by scraping portfolio + GitHub (README-level analysis) + Codolio + Substack. Part of the Overture knowledge base. See `00-README.md`.*
