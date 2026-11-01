/**
 * Digital Presence agent runtime pieces shared by the HTTP server and the site.
 *
 * The prompts, request shape and reply parsing live here rather than inline in
 * server.ts for one reason: the same agent has to be describable to the browser
 * (the panel on /digital-marketing renders its findings) and callable from the
 * API, and the two must not drift. server.ts keeps ownership of model selection
 * and the quota-resilient generation cascade; this file owns what the agent is
 * asked for and how its answer is read back.
 *
 * It sits at the repository root and is imported by server.ts as
 * "./digitalPresenceAgent.js", the same contract mailTransport.ts uses, because
 * that is the one placement the Vercel function build is known to resolve.
 */

export interface VisibilitySnapshotRequest {
  /** Public website the snapshot is run against. */
  website: string;
  sector?: string;
  market?: string;
  /** What the owner wants most: traffic, qualified leads, brand authority. */
  goal?: string;
}

export type FindingSeverity = "critical" | "high" | "medium" | "low";

export interface VisibilityFinding {
  area: string;
  severity: FindingSeverity;
  observation: string;
  fix: string;
  effort: "quick" | "sprint" | "project";
}

export interface VisibilitySnapshot {
  domain: string;
  /** Plain-language read of how the site is currently positioned. */
  positioning: string;
  /** 0-100 visibility estimate. An estimate, not a measured rank. */
  overallScore: number;
  findings: VisibilityFinding[];
  /** Changes that can ship this week without a project. */
  quickWins: string[];
  geo: {
    /** Can an AI assistant answer a buyer question from this site alone? */
    citable: "yes" | "partial" | "no";
    notes: string;
  };
  nextSteps: string[];
  /** Which engine actually produced this: a model id or the local knowledge base. */
  generatedBy: string;
  ranAt: string;
}

const GOAL_LABELS: Record<string, string> = {
  traffic: "organic traffic growth",
  leads: "qualified inbound leads",
  authority: "brand and topical authority",
  local: "local and regional search demand",
};

/** Normalises whatever a visitor typed into something the agent can act on. */
export const normalizeDomain = (input: string): string => {
  const raw = (input || "").trim();
  if (!raw) return "";
  const withoutScheme = raw.replace(/^https?:\/\//i, "").replace(/^www\./i, "");
  return withoutScheme.split(/[/?#]/)[0].toLowerCase();
};

export const websiteUrl = (domain: string): string =>
  domain.startsWith("http") ? domain : `https://${domain}`;

/**
 * The agent's brief. Written so that a wrong answer is still a useful one: it
 * must say what it inferred versus what it verified, and it must never invent
 * metrics it cannot observe.
 */
export const VISIBILITY_AGENT_SYSTEM_PROMPT = `You are Coreenact's Digital Presence Visibility Agent, running a first-pass audit for a prospective client.

Method:
- Inspect the submitted website with live search and page retrieval where available.
- Judge it on five axes: technical SEO health, content and topical authority, conversion and lead capture paths, brand and reputation signals, and Generative Engine Optimization readiness (whether ChatGPT, Copilot, Gemini and Perplexity can cite this site to answer a buyer's question).
- Report only what is observable or clearly inferred. Never invent traffic numbers, ranking positions, review counts or page speed measurements you did not see.
- Every finding pairs an observation with a specific, implementable fix and an honest effort label.

Output: a single JSON object and nothing else. No prose before or after, no code fences. Shape:
{
  "domain": string,
  "positioning": "one or two sentences on how this business currently presents itself",
  "overallScore": integer 0-100,
  "findings": [ { "area": string, "severity": "critical|high|medium|low", "observation": string, "fix": string, "effort": "quick|sprint|project" } ],
  "quickWins": ["up to five actions doable this week"],
  "geo": { "citable": "yes|partial|no", "notes": string },
  "nextSteps": ["three to five prioritised steps"]
}
Return between four and eight findings. Score conservatively: an average small-business site sits between 40 and 60.`;

export const buildVisibilityPrompt = (request: VisibilitySnapshotRequest): string => {
  const domain = normalizeDomain(request.website);
  const goal = request.goal ? GOAL_LABELS[request.goal] ?? request.goal : "qualified inbound leads";
  const sector = request.sector?.trim();
  const market = request.market?.trim();

  return [
    `Run a first-pass digital presence visibility audit for ${websiteUrl(domain)}.`,
    sector ? `Business sector: ${sector}.` : "Business sector: not supplied; infer it from the site.",
    market ? `Target market or geography: ${market}.` : "Target market: not supplied; infer it from the site.",
    `The owner's priority is ${goal}.`,
    `Audit the site on these five axes: technical SEO health; content and topical authority; conversion and lead capture paths; brand and reputation signals; Generative Engine Optimization readiness.`,
    `Return only the JSON object described in your instructions, with "domain" set to "${domain}".`,
  ].join(" ");
};

/**
 * Models wrap JSON in prose or code fences often enough that a strict
 * JSON.parse fails on otherwise-good answers, so the first parse attempt is
 * lenient about surrounding text and only then gives up.
 */
export const parseVisibilityReply = (text: string, domain: string): VisibilitySnapshot | null => {
  if (!text) return null;
  const candidates: string[] = [text.trim()];

  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) candidates.push(fenced[1].trim());

  const braceStart = text.indexOf("{");
  const braceEnd = text.lastIndexOf("}");
  if (braceStart !== -1 && braceEnd > braceStart) candidates.push(text.slice(braceStart, braceEnd + 1));

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate);
      if (parsed && typeof parsed === "object" && Array.isArray(parsed.findings)) {
        return {
          domain: typeof parsed.domain === "string" && parsed.domain ? normalizeDomain(parsed.domain) : domain,
          positioning: String(parsed.positioning ?? "").trim(),
          overallScore: clampScore(parsed.overallScore),
          findings: parsed.findings.slice(0, 8).map(toFinding).filter(Boolean) as VisibilityFinding[],
          quickWins: toStringArray(parsed.quickWins).slice(0, 5),
          geo: {
            citable: normalizeCitable(parsed.geo?.citable),
            notes: String(parsed.geo?.notes ?? "").trim(),
          },
          nextSteps: toStringArray(parsed.nextSteps).slice(0, 6),
          generatedBy: "",
          ranAt: new Date().toISOString(),
        };
      }
    } catch {
      // Try the next candidate.
    }
  }
  return null;
};

const clampScore = (value: unknown): number => {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n)));
};

const toStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.map((entry) => String(entry).trim()).filter(Boolean) : [];

const toFinding = (entry: any): VisibilityFinding | null => {
  if (!entry || typeof entry !== "object") return null;
  const observation = String(entry.observation ?? "").trim();
  const fix = String(entry.fix ?? "").trim();
  if (!observation && !fix) return null;
  const severity: FindingSeverity = ["critical", "high", "medium", "low"].includes(entry.severity)
    ? entry.severity
    : "medium";
  const effort: VisibilityFinding["effort"] = ["quick", "sprint", "project"].includes(entry.effort)
    ? entry.effort
    : "sprint";
  return {
    area: String(entry.area ?? "General").trim() || "General",
    severity,
    observation,
    fix,
    effort,
  };
};

const normalizeCitable = (value: unknown): VisibilitySnapshot["geo"]["citable"] =>
  value === "yes" || value === "no" ? value : "partial";

/**
 * Every surface of the audit is a lead surface, so the agent's closing question
 * has to be the practice's own, not a generic one.
 */
export const visibilityHandoffInterest = (snapshot: VisibilitySnapshot): string =>
  `Digital Presence Audit Follow-up: ${snapshot.domain}`;

/**
 * Shown when the live scan cannot run - no model key configured, quota spent,
 * or the model answered in prose instead of JSON. It states what the paid audit
 * covers rather than pretending to have measured the visitor's site, because an
 * invented score is worse for the practice than an honest refusal.
 */
export const AUDIT_METHODOLOGY: string[] = [
  "120-point technical pass: crawl budget, index hygiene, canonical and redirect chains, structured data coverage, Core Web Vitals field data",
  "Intent mapping: every URL tied to one commercial intent, with cannibalisation and gap clusters called out by page",
  "Topical authority review against the three competitors you are actually ranked against, not the ones you wish you were",
  "Conversion path audit: form friction, proof placement, response latency and what happens to an enquiry after it is sent",
  "Generative Engine Optimization readiness: entity consistency, citable statistics, llms.txt, and whether answer engines can source a claim from your site",
  "Reputation and citation sweep across Google Business Profile, review platforms and the directories that feed model training data",
];
