/**
 * Digital Presence Agent catalogue.
 *
 * These are Coreenact-authored agents, not Microsoft Copilot 101 cards, so they
 * live apart from copilotTopics.ts. They share CopilotTopicDetail exactly, which
 * is what lets copilotTopics.ts append them to COPILOT_TOPIC_DETAILS and have
 * the /ai-agents/:id page, the card grid, the modal and the related-topic rail
 * all render them without a single new view.
 */
import type { CopilotTopicDetail } from "./copilotTopics";

import seoVisibilityImg from "../assets/images/copilot_101_hero_ui_1790326350268.jpg";
import contentEngineImg from "../assets/images/copilot_prompt_formula_1790326363841.jpg";
import socialDistributionImg from "../assets/images/copilot_work_roles_1790326662849.jpg";
import leadQualificationImg from "../assets/images/copilot_dynamics_business_central_1790325891460.jpg";
import reputationImg from "../assets/images/copilot_security_trust_1790326648762.jpg";
import aiCitationImg from "../assets/images/agentic_ai_orchestration_1790754514111.jpg";

export const DIGITAL_PRESENCE_BADGE = "Digital Presence Agent";

export const DIGITAL_PRESENCE_AGENTS: CopilotTopicDetail[] = [
  {
    id: "presence-search-geo-agent",
    category: "presence",
    badge: DIGITAL_PRESENCE_BADGE,
    appTitle: "Search & GEO Visibility Agent",
    title: "Autonomous Search & Generative Engine Optimization",
    subtitle: "Continuous technical SEO auditing plus AI-answer visibility scoring across Google, Bing and LLM assistants",
    imageUrl: seoVisibilityImg,
    imageAlt: "AI agent running a continuous technical SEO and generative engine optimization audit",
    tagline: "Crawl, score and open fix tickets without being asked",
    summary:
      "A scheduled agent that crawls the public site the way Googlebot and AI crawlers do, then reports on the two things that decide modern visibility: technical health (crawl budget, Core Web Vitals, canonical hygiene, structured data coverage) and answer-engine readiness (whether ChatGPT, Perplexity, Copilot and Gemini AI Overviews can extract and cite the page at all). Every finding is emitted as a prioritised, owner-assigned work item rather than a static PDF.",
    keyCapabilities: [
      "Full-site crawl on a schedule with regression diffing against the previous run, so broken redirects and lost headings surface the day they appear",
      "Core Web Vitals field-and-lab tracking (LCP, INP, CLS) with page-level attribution to the offending asset, script or layout shift",
      "Schema markup generation and validation for Organization, Service, FAQPage, BreadcrumbList and Article, injected as machine-readable JSON-LD",
      "Generative Engine Optimization scoring: entity clarity, question-shaped headings, citable statistics, and llms.txt completeness per page",
      "Keyword intent clustering that maps every URL to one commercial intent and flags cannibalisation between competing pages",
    ],
    howItWorks: [
      "Agent crawls the sitemap and builds a page inventory with template classification and priority weighting",
      "Technical, content and GEO rule packs score each page; scores are compared to the last crawl to isolate genuine regressions",
      "Each finding is ranked by expected traffic impact against remediation effort and routed to a named owner",
      "Owners approve or dismiss; accepted fixes become pull requests or CMS tasks, and the next crawl proves whether the score moved",
    ],
    complianceNote: "Reads public pages and first-party analytics only; no PII leaves the property and every crawl is logged with a retention window.",
  },
  {
    id: "presence-content-engine-agent",
    category: "presence",
    badge: DIGITAL_PRESENCE_BADGE,
    appTitle: "Topical Authority Content Agent",
    title: "Research-to-Draft Content Engine",
    subtitle: "Brief generation, first drafts, internal linking and publication handoff for a steady editorial cadence",
    imageUrl: contentEngineImg,
    imageAlt: "AI content agent producing research briefs, drafts and internal link suggestions",
    tagline: "One brief-to-publish pipeline, run every week",
    summary:
      "An agent that owns the middle of the content funnel: it finds the question worth answering, proves the angle against the current SERP and AI answers, writes a grounded brief, produces the draft in house voice, and hands off a linked, formatted, publish-ready page. Written by consultants, scaled by the agent, so subject-matter depth is never traded for volume.",
    keyCapabilities: [
      "Gap analysis against competitor topicals, surfacing questions no one in the niche answers with enough authority",
      "Evidence-first briefs: target query, search intent, required subtopics, entity list, statistics with sources, and the internal links a new page must receive",
      "Long-form drafts structured for answer extraction, with question-shaped H2s, summary-first paragraphs and cited numbers",
      "Brand-voice alignment learned from approved past material, keeping terminology, sentence length and regional spelling consistent",
      "Refresh detection that flags ageing pages losing position and proposes an update instead of net-new content",
    ],
    howItWorks: [
      "Agent reads the approved topic cluster map and rank-orders candidate titles by intent value and effort",
      "Live search results and existing site content are retrieved and compared to define a differentiated angle",
      "A brief is generated and sent for a single editorial approval, with the target keyword and internal links already fixed",
      "The accepted brief becomes a draft with citations; a human consultant reviews technical claims before scheduling",
    ],
    complianceNote: "Every claim is required to carry a retrievable source; drafts are held for human review and never auto-published.",
  },
  {
    id: "presence-social-distribution-agent",
    category: "presence",
    badge: DIGITAL_PRESENCE_BADGE,
    appTitle: "Social Distribution Agent",
    title: "Multi-Channel Repurposing & Distribution",
    subtitle: "Turns one approved asset into platform-native posts, carousels and newsletters on a governed calendar",
    imageUrl: socialDistributionImg,
    imageAlt: "AI agent repurposing one content asset into platform-native social posts",
    tagline: "One asset, twelve touchpoints, zero blank calendars",
    summary:
      "Distribution is where good content usually dies. This agent takes an approved article, case study or webinar recording and produces the full set of derivative posts - LinkedIn text and carousel, X thread, industry-group commentary, newsletter block and short-form video script - each written for the conventions of its platform rather than truncated from the same paragraph. Everything lands on a reviewable calendar with UTM parameters already applied.",
    keyCapabilities: [
      "Platform-native variants with distinct structures: hook-and-proof for LinkedIn, thread arcs for X, benefit-led sections for newsletters",
      "Carousel and visual copy generation with slide-by-slide text plus design notes, so a designer or template can execute immediately",
      "Evergreen recycling that re-sequences high-performing posts on a cadence instead of relying on one-shot publication",
      "Account-targeted sequencing that aligns post timing with ABM list pushes for named enterprise accounts",
      "Automatic UTM tagging and outcome tracking so each variant's pipeline contribution, not just reach, is measurable",
    ],
    howItWorks: [
      "Source asset is ingested and its core claims, data points and quotes are extracted as reusable blocks",
      "Agent drafts the platform set from those blocks and checks each against channel length and tone constraints",
      "A marketer approves, edits or reschedules entries on a two-week rolling calendar",
      "Approved posts publish through the channel API; performance feeds back into which angles get prioritised next",
    ],
    complianceNote: "Publishing is human-gated and brand-blocked topics are refused before drafting, protecting the Microsoft partner positioning.",
  },
  {
    id: "presence-lead-qualification-agent",
    category: "presence",
    badge: DIGITAL_PRESENCE_BADGE,
    appTitle: "Lead Qualification Agent",
    title: "Conversational Lead Capture & Routing",
    subtitle: "Qualifies every enquiry in the visitor's language, scores it, and files a clean record into CRM",
    imageUrl: leadQualificationImg,
    imageAlt: "AI agent qualifying website visitors and routing them into the CRM pipeline",
    tagline: "Speed-to-lead measured in seconds, not business days",
    summary:
      "The agent that sits between traffic and revenue. It answers instantly on every page, asks the three or four questions that actually predict fit - ERP product and licence count, current platform, go-live window, country and statutory scope - scores the conversation, and either books a meeting directly or escalates to the right consultant. The output is a structured, enriched record in the CRM rather than a wall of chat text.",
    keyCapabilities: [
      "Page-aware opening questions, so a visitor on the NAV migration page is asked different things from one on the GST localization page",
      "Fit scoring on licence count, timeline, industry and region, with hot leads fast-tracked to calendar and cold enquiries nurtured",
      "Company enrichment from domain and public signals before the first human touch, giving consultants a briefed opening call",
      "Structured handoff that writes disposition, budget band, product interest and next step into the CRM in the existing field schema",
      "Instant follow-up sequencing with the relevant case study or pricing note attached to the specific pain the visitor described",
    ],
    howItWorks: [
      "Visitor opens chat; agent identifies the referring page and pulls the grounded answer set for that topic",
      "Qualifying questions adapt to the answers given, skipping anything already known from form or cookie context",
      "Intent and fit are scored, and leads above threshold are offered a booking slot in the same turn",
      "The conversation resolves into a CRM record with source, score and transcript summary, and the owner is notified",
    ],
    complianceNote: "Consent is captured before storage, personal data is retained only for the declared purpose, and visitors can request deletion at any time.",
  },
  {
    id: "presence-reputation-agent",
    category: "presence",
    badge: DIGITAL_PRESENCE_BADGE,
    appTitle: "Reputation & Review Agent",
    title: "Review Monitoring & Response Intelligence",
    subtitle: "Watches Google Business Profile, Clutch and G2, drafts on-brand replies and routes service failures",
    imageUrl: reputationImg,
    imageAlt: "AI agent monitoring review platforms and drafting reputation responses",
    tagline: "Every review answered, every complaint escalated",
    summary:
      "Local and B2B marketplace reviews are the last unowned part of most partner marketing stacks. This agent watches Google Business Profile plus the platforms that matter for an ERP practice - Clutch, G2, GoodFirms - classifies sentiment and topic, drafts a response that matches the reviewer's actual point, and pushes genuine service failures to the account owner before they become visible pattern damage.",
    keyCapabilities: [
      "Cross-platform collection with deduplication, so the same client story told twice does not generate two contradictory replies",
      "Topic classification separating implementation quality, support responsiveness, pricing and regional service coverage",
      "Response drafting that acknowledges specifics, never argues publicly, and moves substantive disputes to a private channel",
      "Negative-signal escalation to the owning consultant with full context, turning a review into a retention conversation",
      "Review-request timing that asks satisfied clients after measured project milestones, growing the corpus organically",
    ],
    howItWorks: [
      "Agent polls connected review sources on a schedule and stores new items with normalised fields",
      "Each item is scored for sentiment, severity and topic, and matched to the internal account where possible",
      "A reply draft is produced for approval; low-severity positive reviews may auto-respond under policy",
      "Weekly digest rolls sentiment trend, response latency and review velocity into one reputation score",
    ],
    complianceNote: "No incentivised or fabricated reviews: responses disclose that they come from the business and never reveal client confidential details.",
  },
  {
    id: "presence-ai-citation-agent",
    category: "presence",
    badge: DIGITAL_PRESENCE_BADGE,
    appTitle: "AI Citation Monitor",
    title: "Answer-Engine Position & Citation Tracking",
    subtitle: "Tracks how ChatGPT, Copilot, Gemini and Perplexity describe the brand, and fixes what they get wrong",
    imageUrl: aiCitationImg,
    imageAlt: "AI agent monitoring how large language models describe a brand and its services",
    tagline: "Being the cited answer, not the omitted one",
    summary:
      "Buyers increasingly ask an assistant who to shortlist for a Business Central implementation before they open a search engine. This agent runs a standing question set through the major answer engines, records whether Coreenact is mentioned, cited, mispositioned or absent, and treats the difference between the model's description and the intended positioning as a backlog to work down.",
    keyCapabilities: [
      "Standing prompt library covering partner selection, licensing cost, GST localization and NAV migration questions, re-asked on a schedule",
      "Mention, citation and sentiment tracking per engine, with version-to-version diffs when a model changes its answer",
      "Positioning drift detection that flags incorrect claims, such as a wrong geography, product scope or partner status, as an incident",
      "Source authority mapping that identifies which third-party pages the engines actually cite and prioritises earning those placements",
      "Structured-content remediation: entity-consistent pages, FAQ blocks, llms.txt and schema updates that make the right answer easiest to extract",
    ],
    howItWorks: [
      "Agent submits the approved question set across engines and captures answers with any cited URLs",
      "Responses are parsed for brand mention, factual accuracy, competitive framing and citation source",
      "Differences from the declared positioning become tickets, split into on-site fixes and digital-PR targets",
      "Monthly trend shows share of model answers held against the direct competitors named in the same prompts",
    ],
    complianceNote: "Queries are run from approved accounts within each service's terms; no synthetic reviews or coordinated prompting are used to influence answers.",
  },
];
