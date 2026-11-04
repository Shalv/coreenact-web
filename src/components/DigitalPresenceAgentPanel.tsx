import React, { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Globe2,
  Loader2,
  Radar,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

import {
  AUDIT_METHODOLOGY,
  VisibilityFinding,
  VisibilitySnapshot,
  normalizeDomain,
  visibilityHandoffInterest,
} from "../../digitalPresenceAgent";

interface SnapshotResponse {
  snapshot: VisibilitySnapshot | null;
  methodology?: string[];
  notice?: string;
  error?: string;
  rateLimited?: boolean;
  modelUsed?: string;
  groundingSources?: Array<{ title: string; url: string }>;
}

interface DigitalPresenceAgentPanelProps {
  onOpenContact: (interest?: string) => void;
  /** Opens /ai-agents/:id so a recommendation can be read as a real page. */
  onOpenTopic?: (id: string) => void;
}

const GOALS = [
  { id: "leads", label: "Qualified inbound leads" },
  { id: "traffic", label: "Organic traffic growth" },
  { id: "authority", label: "Topical & brand authority" },
  { id: "local", label: "Local / regional demand" },
];

const SEVERITY_STYLES: Record<VisibilityFinding["severity"], string> = {
  critical: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300 dark:border-red-900/60",
  high: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-300 dark:border-orange-900/60",
  medium: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-900/60",
  low: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-900/60",
};

const EFFORT_LABELS: Record<VisibilityFinding["effort"], string> = {
  quick: "Quick win",
  sprint: "One sprint",
  project: "Project",
};

/**
 * The Search & GEO Visibility Agent, exposed as a free first-pass scan.
 *
 * It is deliberately a snapshot rather than a fake audit: the server either
 * returns a structured reading of the visitor's site, or it returns the audit
 * scope and says so. A panel that invented a score to sell a retainer would be
 * the weakest possible proof of the practice's own advice.
 */
export const DigitalPresenceAgentPanel: React.FC<DigitalPresenceAgentPanelProps> = ({
  onOpenContact,
  onOpenTopic,
}) => {
  const [website, setWebsite] = useState("");
  const [sector, setSector] = useState("");
  const [market, setMarket] = useState("");
  const [goal, setGoal] = useState("leads");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<SnapshotResponse | null>(null);

  const domain = normalizeDomain(website);
  const canRun = domain.includes(".") && !loading;

  const runSnapshot = async () => {
    if (!canRun) return;
    setLoading(true);
    setResponse(null);
    try {
      const res = await fetch("/api/agents/visibility-snapshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ website: domain, sector, market, goal }),
      });
      const data: SnapshotResponse = await res.json();
      if (!res.ok && !data.error) {
        setResponse({ snapshot: null, notice: "The scan service responded unexpectedly. Try the full audit instead." });
      } else {
        setResponse(data);
      }
    } catch {
      setResponse({
        snapshot: null,
        notice: "The scan could not reach our agent service. The full audit is run by a consultant either way.",
      });
    } finally {
      setLoading(false);
    }
  };

  const snapshot = response?.snapshot ?? null;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold">
            <Radar className="w-3 h-3" />
            <span>Live Agent</span>
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Search &amp; GEO Visibility Agent
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-heading">
          Run a free first-pass visibility scan on your website
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-3xl leading-relaxed">
          The agent reads your public site against the same five axes our consultants score on: technical SEO health, topical authority, conversion paths, reputation signals, and whether AI answer engines can actually cite you. It is a snapshot, not the 120-point audit &mdash; and it never invents a number it did not observe.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="md:col-span-1 space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Website
            </span>
            <div className="relative">
              <Globe2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                inputMode="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && canRun && runSnapshot()}
                placeholder="yourcompany.com"
                className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </label>

          <label className="space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Sector <span className="font-normal normal-case tracking-normal">(optional)</span>
            </span>
            <input
              type="text"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              placeholder="Manufacturing, retail, education..."
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Target market <span className="font-normal normal-case tracking-normal">(optional)</span>
            </span>
            <input
              type="text"
              value={market}
              onChange={(e) => setMarket(e.target.value)}
              placeholder="India, GCC, North America..."
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="space-y-1.5 flex-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Primary goal
            </span>
            <div className="flex flex-wrap gap-2">
              {GOALS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setGoal(item.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    goal === item.id
                      ? "bg-blue-600 text-white font-semibold"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={runSnapshot}
            disabled={!canRun}
            className="px-5 py-3 rounded-lg font-bold text-sm bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white shadow-md transition flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Agent is scanning...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Run Visibility Scan</span>
              </>
            )}
          </button>
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-sky-500" />
            <span>Free scans are limited per address per hour, so the queue stays open to real prospects.</span>
          </div>
        )}

        {response && !loading && renderResult(response, snapshot, onOpenContact, onOpenTopic)}
      </div>
    </div>
  );
};

const renderResult = (
  response: SnapshotResponse,
  snapshot: VisibilitySnapshot | null,
  onOpenContact: (interest?: string) => void,
  onOpenTopic?: (id: string) => void,
) => {
  if (response.error && !snapshot) {
    return (
      <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-900/60 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed">{response.error}</p>
      </div>
    );
  }

  if (!snapshot) {
    return (
      <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {response.notice ?? "The live scan is unavailable right now."}
        </p>
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          What the full audit covers
        </div>
        <ul className="space-y-2">
          {(response.methodology ?? AUDIT_METHODOLOGY).map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const score = snapshot.overallScore;
  const scoreBand =
    score >= 75 ? "text-emerald-600 dark:text-emerald-400" : score >= 50 ? "text-amber-600 dark:text-amber-400" : "text-red-600 dark:text-red-400";

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Visibility estimate
          </div>
          <div className={`text-4xl font-extrabold mt-1 ${scoreBand}`}>{score}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            out of 100 &mdash; first-pass estimate, not a measured rank
          </div>
        </div>

        <div className="md:col-span-2 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            How {snapshot.domain} currently reads
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {snapshot.positioning || "No positioning summary was returned."}
          </p>
          <div className="flex items-start gap-2 pt-1">
            <ShieldCheck
              className={`w-4 h-4 shrink-0 mt-0.5 ${
                snapshot.geo.citable === "yes"
                  ? "text-emerald-600 dark:text-emerald-400"
                  : snapshot.geo.citable === "no"
                    ? "text-red-600 dark:text-red-400"
                    : "text-amber-600 dark:text-amber-400"
              }`}
            />
            <div>
              <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
                AI answer engines can cite you: {snapshot.geo.citable}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-0.5">{snapshot.geo.notes}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Findings ({snapshot.findings.length})
        </div>
        {snapshot.findings.map((finding, index) => (
          <div
            key={`${finding.area}-${index}`}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${SEVERITY_STYLES[finding.severity]}`}>
                {finding.severity}
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{finding.area}</span>
              <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <Zap className="w-3 h-3" />
                {EFFORT_LABELS[finding.effort]}
              </span>
            </div>
            {finding.observation && (
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{finding.observation}</p>
            )}
            {finding.fix && (
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                <span>{finding.fix}</span>
              </p>
            )}
          </div>
        ))}
      </div>

      {snapshot.quickWins.length > 0 && (
        <div className="p-5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-blue-800 dark:text-sky-300">
            This week, without a project
          </div>
          <ul className="space-y-1.5">
            {snapshot.quickWins.map((win) => (
              <li key={win} className="text-xs sm:text-sm text-blue-900 dark:text-sky-100 leading-relaxed flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-1" />
                <span>{win}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {onOpenTopic && snapshot.nextSteps.length > 0 && (
        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Next steps the agent recommends
          </div>
          <ol className="space-y-1.5">
            {snapshot.nextSteps.map((step, index) => (
              <li key={step} className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex items-start gap-2.5">
                <span className="w-5 h-5 rounded bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          onClick={() => onOpenContact(visibilityHandoffInterest(snapshot))}
          className="px-5 py-3 rounded-lg font-bold text-sm bg-[#093c56] hover:bg-[#093c56] text-white shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>Book the full 120-point audit</span>
        </button>
        {onOpenTopic && (
          <button
            onClick={() => onOpenTopic("presence-search-geo-agent")}
            className="px-4 py-3 rounded-lg text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <Radar className="w-4 h-4 text-blue-600 dark:text-sky-400" />
            <span>See how this agent works</span>
          </button>
        )}
        <span className="text-[11px] text-slate-400 dark:text-slate-500 sm:ml-auto">
          Scanned by {snapshot.generatedBy || "Coreenact visibility agent"}
        </span>
      </div>
    </div>
  );
};
